// src/services/cohereAIService.ts
// Gọi API AI thật qua Cohere (chat/v2), model command-a-03-2025.
// Giao diện giống fakeAIService để review-import hoạt động không đổi.
import type { CVData, Skill } from '../types';
import type { SavedJob } from '../store/slices/jobSlice';
import { buildSchemaDescription } from './aiSchema';
import type { AIContext, AIResponse } from './aiTypes';
import { formatAIRulesForPrompt } from '../store/slices/rulesSlice';

const COHERE_ENDPOINT = 'https://api.cohere.com/v2/chat';
const COHERE_MODEL = 'command-a-03-2025';

function getAPIKey(): string {
  // Đọc key từ biến môi trường (Vite: import.meta.env).
  // Trim khoảng trắng + bỏ dấu nháy phòng key bị dán kèm ký tự thừa.
  return (import.meta.env.VITE_COHERE_API_KEY || '').replace(/^["'\s]+|["'\s]+$/g, '');
}

export function hasCohereKey(): boolean {
  return getAPIKey().length > 0;
}

// Map tên ngôn ngữ (từ UI) sang ngôn ngữ tự nhiên cho prompt AI.
const RESOLVE_LANG: Record<string, string> = {
  Vietnamese: 'tiếng Việt',
  English: 'English',
  'Tiếng Việt': 'tiếng Việt',
  '日本語': 'Japanese',
  '한국어': 'Korean',
  '简体中文': 'Simplified Chinese',
  'Deutsch': 'German',
  'Français': 'French',
  'Español': 'Spanish',
};

// Prompt điều hướng AI trả JSON CV đúng cấu trúc.
function buildSystemPrompt(job?: SavedJob | null): string {
  const jobInfo = job
    ? `\nJOB ĐANG ACTIVE:\nTitle: ${job.title}\nCompany: ${job.company}\nSkills yêu cầu: ${job.requiredSkills.join(', ')}\nKeywords: ${job.keywords.join(', ')}\nJD: ${job.description}`
    : '';
  const rulesText = formatAIRulesForPrompt([]);
  const rulesSection = rulesText ? `\n${rulesText}\n` : '';
  return `Bạn là trợ lý hoàn thiện CV chuyên nghiệp.
${buildSchemaDescription()}
${jobInfo}
${rulesSection}
Khi người dùng yêu cầu sửa/điền/sinh dữ liệu CV, trả về độc nhất một đoạn JSON hợp lệ khớp schema trên (chỉ những key bạn thay đổi, hoặc toàn bộ nếu cần). Không thêm văn bản ngoài JSON.
Khi người dùng chỉ hỏi ý kiến/tư vấn, trả về văn bản thuần (không phải JSON).`;
}

async function callCohere(prompt: string, context: AIContext): Promise<string> {
  const key = getAPIKey();
  const resp = await fetch(COHERE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: COHERE_MODEL,
      messages: [
        { role: 'system', content: buildSystemPrompt(context.job) },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Cohere API error ${resp.status}: ${errText.slice(0, 200)}`);
  }

  const data = await resp.json();
  return data?.message?.content?.[0]?.text ?? '';
}

/** Trích JSON (nếu có) khỏi câu trả lời text. */
function extractJSON(text: string): Partial<CVData> | null {
  const trimmed = text.trim();
  // Thử parse trực tiếp cả text.
  if (trimmed.startsWith('{')) {
    try {
      return JSON.parse(trimmed) as Partial<CVData>;
    } catch {
      // fallthrough
    }
  }
  // Lấy khối JSON trong cặp ```json ... ``` hoặc JSON duy nhất.
  const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence) {
    try {
      return JSON.parse(fence[1].trim()) as Partial<CVData>;
    } catch {
      return null;
    }
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    try {
      return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1)) as Partial<CVData>;
    } catch {
      return null;
    }
  }
  return null;
}

export async function cohereAIAssist(
  prompt: string,
  context: AIContext
): Promise<AIResponse> {
  const text = await callCohere(prompt, context);
  if (!text) {
    return { kind: 'message', text: 'AI không trả về nội dung. Vui lòng thử lại.' };
  }

  const cv = extractJSON(text);
  if (cv) {
    return {
      kind: 'cv_json',
      text: 'AI đã tạo dữ liệu CV. Hãy xem và chọn phần muốn áp dụng nhé!',
      cv,
    };
  }
  return { kind: 'message', text };
}

// ==================== AI Fix CV theo kết quả ATS ====================
export interface ATSResultInfo {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
  breakdown: { skills: number; experience: number; keywords: number; education: number };
}

export interface ATSFixInput {
  job?: SavedJob | null;
  ats: ATSResultInfo;
  currentCV: CVData;
}

/** Build prompt cho AI: trình bày tình trạng ATS + job + CV, yêu cầu trả dữ liệu CV sửa lại. */
function buildATSFixPrompt(input: ATSFixInput): string {
  const { job, ats, currentCV } = input;
  const jobInfo = job
    ? `JOB ĐANG ACTIVE:
Title: ${job.title}
Company: ${job.company}
Skills yêu cầu: ${job.requiredSkills.join(', ')}
Keywords: ${job.keywords.join(', ')}
JD: ${job.description}`
    : 'Không có job active.';

  const cvText = [
    `Tóm tắt hiện tại: ${currentCV.summary}`,
    `Mục tiêu: ${currentCV.objective}`,
    `Kỹ năng hiện có: ${currentCV.skills.map((s) => s.name).join(', ')}`,
    `Kinh nghiệm: ${currentCV.experience.map((e) => `${e.position} at ${e.company}: ${e.description}`).join('\n')}`,
  ].join('\n');

  const rulesText = formatAIRulesForPrompt([]);
  const rulesSection = rulesText ? `\n${rulesText}\n` : '';

  return `Bạn là chuyên gia tối ưu CV để vượt qua ATS.

${jobInfo}

${rulesSection}
KẾT QUẢ ATS HIỆN TẠI:
- Điểm: ${ats.score}/100
- Kỹ năng khớp: ${ats.matchedSkills.join(', ') || 'không có'}
- Kỹ năng thiếu: ${ats.missingSkills.join(', ') || 'không có'}
- Điểm breakdown: Skills ${breakdownNum(ats.breakdown.skills)} · Experience ${breakdownNum(ats.breakdown.experience)} · Keywords ${breakdownNum(ats.breakdown.keywords)} · Education ${breakdownNum(ats.breakdown.education)}
- Gợi ý từ ATS:
${ats.suggestions.map((s) => `  • ${s}`).join('\n') || '  (không có)'}

CV HIỆN TẠI:
${cvText}

Hãy sửa/cải thiện CV để đáp ứng tốt hơn yêu cầu công việc và khắc phục những điểm ATS đang thiếu:
- Cập nhật summary và objective để nhấn mạnh kỹ năng/kinh nghiệm phù hợp job.
- Bổ sung các kỹ năng còn thiếu (chỉ những kỹ năng hợp lệ với vị trí).
- Cải thiện mô tả kinh nghiệm để highlight từ khóa job.
Trả về CHỈ MỘT đoạn JSON hợp lệ đúng schema CV, chỉ đưa key: summary, objective, skills, experience (các key bạn thay đổi). Không thêm văn bản ngoài JSON.`;
}

function breakdownNum(n: number): number {
  return Math.round(n);
}

/** Heuristic fallback khi không có key: chỉ thêm missing skills còn thiếu vào CV. */
function heuristicFixATS(input: ATSFixInput): Partial<CVData> {
  const existing = new Set(input.currentCV.skills.map((s) => s.name.toLowerCase()));
  const added: Skill[] = [];
  for (const name of input.ats.missingSkills) {
    const clean = name.trim();
    if (!clean || existing.has(clean.toLowerCase())) continue;
    existing.add(clean.toLowerCase());
    added.push({ id: `fix-${Date.now()}-${added.length}`, name: clean, level: 3, category: '' });
    if (added.length >= 10) break;
  }
  if (added.length === 0) return {};
  return { skills: [...input.currentCV.skills, ...added] };
}

export async function fixCVForATS(input: ATSFixInput): Promise<AIResponse> {
  if (!hasCohereKey()) {
    const cv = heuristicFixATS(input);
    return cv && Object.keys(cv).length > 0
      ? {
          kind: 'cv_json',
          text: 'AI (offline) đã thêm các kỹ năng còn thiếu. Hãy chọn phần bạn muốn áp dụng.',
          cv,
        }
      : { kind: 'message', text: 'Không có key AI. CV hiện tại đã đủ mọi kỹ năng ATS gợi ý.' };
  }

  const prompt = buildATSFixPrompt(input);
  const context: AIContext = {
    schema: buildSchemaDescription(),
    currentCV: input.currentCV,
    job: input.job,
  };

  try {
    const text = await callCohere(prompt, context);
    if (!text) {
      return { kind: 'message', text: 'AI không trả về nội dung. Vui lòng thử lại.' };
    }
    const cv = extractJSON(text);
    if (cv) {
      return {
        kind: 'cv_json',
        text: '✨ AI đã hoàn thiện CV dựa trên kết quả ATS. Chọn phần bạn muốn áp dụng.',
        cv,
      };
    }
    return { kind: 'message', text };
  } catch (err) {
    console.error('ATS AI Fix error:', err);
    // Qua heuristic nếu Cohere lỗi.
    const cv = heuristicFixATS(input);
    return cv && Object.keys(cv).length > 0
      ? { kind: 'cv_json', text: 'Gọi AI lỗi. Đã thêm thủ công các kỹ năng còn thiếu.', cv }
      : { kind: 'message', text: 'Gọi AI gặp lỗi và không có kỹ năng thiếu nào thêm được. Vui lòng thử lại.' };
  }
}

// ==================== Trích xuất thông tin job từ JD ====================
export interface ExtractedJob {
  title?: string;
  company?: string;
  location?: string;
  url?: string;
  salary?: string;
  technologies?: string;
  requiredSkills?: string;
  keywords?: string;
}

const JOB_SCHEMA = `Mô tả công việc được lưu với các trường JSON:
{ "title": string, "company": string, "location": string, "url": string, "salary": string, "technologies": string (phân tách bằng dấu phẩy), "requiredSkills": string (phân tách bằng dấu phẩy), "keywords": string (phân tách bằng dấu phẩy) }`;

async function callCohereJob(jd: string): Promise<string> {
  const key = getAPIKey();
  const resp = await fetch(COHERE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: COHERE_MODEL,
      messages: [
        { role: 'system', content: `Bạn là trợ lý phân tích mô tả công việc. Đọc JD và trả về CHỈ MỘT đoạn JSON hợp lệ theo: ${JOB_SCHEMA}. Nếu không có thông tin, đặt giá trị rỗng. Không thêm văn bản ngoài JSON.` },
        { role: 'user', content: jd },
      ],
    }),
  });

  if (!resp.ok) {
    throw new Error(`Cohere job parse error ${resp.status}`);
  }
  const data = await resp.json();
  return data?.message?.content?.[0]?.text ?? '';
}

/** Heuristic fallback khi không có key. */
function heuristicExtractJob(jd: string): ExtractedJob {
  const titleLines = jd.split('\n').map((l) => l.trim()).filter(Boolean);
  // Tìm dòng có vẻ là tiêu đề (chữ hoa/đầu bài).
  const title = titleLines.find((l) => l.replace(/[^a-zA-ZÀ-ỹ0-9 ]/g, '').length < 60 && /[A-Z]/.test(l));
  const salary = jd.match(/\$[\d.,kKmM+-]+|\d[\d.,]+\s?(triệu|tr|rub|vnđ|USD|EUR)/i)?.[0];
  const location = jd.match(/(?:tại|location)[: ]*([A-Za-zÀ-ỹ\s,]+(?:City|HN|HCM|Hà Nội|TP\.HCM|Vietnam|Việt Nam)?)/i)?.[1]?.trim();
  return {
    title: title || '',
    company: '',
    location: location || '',
    url: jd.match(/https?:\/\/[^\s)]+/)?.[0] || '',
    salary: salary || '',
  };
}

export async function extractJobFromJD(jd: string): Promise<ExtractedJob> {
  // Ưu tiên Cohere khi có key.
  if (hasCohereKey()) {
    try {
      const text = await callCohereJob(jd);
      const json = text.match(/\{[\s\S]*\}/);
      if (json) {
        const parsed = JSON.parse(json[0]) as Record<string, unknown>;
        const pick = (k: string) => (typeof parsed[k] === 'string' ? (parsed[k] as string) : '');
        return {
          title: pick('title'),
          company: pick('company'),
          location: pick('location'),
          url: pick('url'),
          salary: pick('salary'),
          technologies: pick('technologies') || pick('tech'),
          requiredSkills: pick('requiredSkills') || pick('skills'),
          keywords: pick('keywords'),
        };
      }
    } catch {
      // fallback heuristic
    }
  }
  return heuristicExtractJob(jd);
}

// ==================== Tạo email xin việc từ job + CV ====================
export interface GeneratedEmail {
  subject: string;
  body: string;
}

/** Heuristic fallback khi không có key Cohere. */
function heuristicCoverEmail(jobName: string, company: string, candidateName: string): GeneratedEmail {
  const subject = `Ứng tuyển ${jobName || 'vị trí'}${company ? ` - ${company}` : ''}`;
  const body = `Kính gửi ${company || 'anh/chị phòng nhân sự'},

Tôi tên là ${candidateName || ''}, xin phép ứng tuyển vào vị trí ${jobName || ''} tại quý công ty.

Tôi rất quan tâm đến công việc này và tin rằng với những kỹ năng cùng kinh nghiệm của mình, tôi có thể đóng góp tích cực cho sự phát triển của công ty.

Xin cảm ơn anh/chị đã xem xét, và tôi rất mong có cơ hội được trao đổi thêm trong buổi phỏng vấn.

Trân trọng,
${candidateName || ''}`;
  return { subject, body };
}

export async function generateCoverEmail(input: {
  jobName?: string;
  company?: string;
  candidateName?: string;
  skills?: string[];
  summary?: string;
  language?: string;
}): Promise<GeneratedEmail> {
  const langName = RESOLVE_LANG[input.language || 'Vietnamese'] || input.language || 'Vietnamese';
  // Nếu có key Cohere → gọi AI để soạn thư chuyên nghiệp hơn.
  if (hasCohereKey()) {
    try {
      const key = getAPIKey();
      const promptInfo = [
        `Vị trí: ${input.jobName || 'không rõ'}`,
        `Công ty: ${input.company || 'không rõ'}`,
        `Tên ứng viên: ${input.candidateName || 'không rõ'}`,
        `Kỹ năng: ${input.skills?.join(', ') || 'không rõ'}`,
        `Tóm tắt: ${input.summary || ''}`,
      ].join('\n');

      const resp = await fetch(COHERE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: COHERE_MODEL,
          messages: [
            {
              role: 'system',
              content: `Bạn là trợ lý viết thư xin việc chuyên nghiệp. Viết email SOẠN BẰNG NGÔN NGỮ: ${langName}. Trả về CHỈ MỘT đoạn JSON: { "subject": string, "body": string }. Không thêm văn bản ngoài JSON.`,
            },
            { role: 'user', content: `Hãy viết email xin việc bằng ngôn ngữ "${langName}" cho:\n${promptInfo}` },
          ],
        }),
      });
      if (resp.ok) {
        const data = await resp.json();
        const text = data?.message?.content?.[0]?.text ?? '';
        const m = text.match(/\{[\s\S]*\}/);
        if (m) {
          const parsed = JSON.parse(m[0]) as Record<string, unknown>;
          const subject = typeof parsed.subject === 'string' ? parsed.subject : '';
          const body = typeof parsed.body === 'string' ? parsed.body : '';
          if (subject && body) return { subject, body };
        }
      }
    } catch {
      // fallback heuristic
    }
  }
  return heuristicCoverEmail(input.jobName || '', input.company || '', input.candidateName || '');
}
