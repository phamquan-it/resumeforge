// src/services/fakeAIService.ts
// Fake AI assistant — mô phỏng API AI (hoặc gọi Cohere thật nếu có key).
// Nhận prompt + context (schema, CV hiện tại, job active) và trả về:
//   - message: lời khuyên/tư vấn dạng text
//   - cv_json: dữ liệu CV gợi ý (dạng Partial<CVData>) để người dùng review rồi import
import type { CVData } from '../types';
import type { SavedJob } from '../store/slices/jobSlice';
import {
  hasCohereKey,
  cohereAIAssist,
  fixCVForATS as cohereFixCVForATS,
  type ATSFixInput,
  type ATSResultInfo,
} from './cohereAIService';
import type { AIContext, AIResponse } from './aiTypes';
import { buildSchemaDescription } from './aiSchema';

export type { AIContext, AIResponse };
export { buildSchemaDescription };
export type { ATSFixInput, ATSResultInfo };

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// Một vài từ khóa để quyết định fake AI nên trả message hay cv_json.
const CV_KEYWORDS = ['skill', 'kỹ năng', 'summary', 'tóm tắt', 'objective', 'mục tiêu',
  'project', 'dự án', 'experience', 'kinh nghiệm', 'education', 'học vấn',
  'hoàn', 'điền', 'thêm', 'tạo', 'cập nhật', 'sửa', 'improve', 'highlight'];

const messageKeywords = ['tư vấn', 'advice', 'gợi ý không', 'review', 'đánh giá', 'nên làm',
  'tips', 'làm sao', 'how', 'bí quyết', 'khuyên'];

function normalizeSkillName(name: string): string {
  return name.trim().replace(/^(\.net|\.js|\.ts|\.tsx|\.css|\.html)$/i, (m) => m.toLowerCase());
}

/** Tạo các skill gợi ý từ job (kết hợp requiredSkills + technologies). */
function suggestSkills(job: SavedJob, seen: string[]): Array<{ name: string; level: number }> {
  const raw = [...job.requiredSkills, ...job.technologies];
  const seenLower = new Set(seen.map((s) => s.toLowerCase()));
  const out: Array<{ name: string; level: number }> = [];
  for (const s of raw) {
    const name = normalizeSkillName(s);
    if (!name) continue;
    if (seenLower.has(name.toLowerCase())) continue;
    seenLower.add(name.toLowerCase());
    out.push({ name, level: 3 });
    if (out.length >= 8) break;
  }
  return out;
}

// Kiểm tra prompt có chứa khối text CV (từ PDF) hay không.
function detectPDFText(prompt: string): string | null {
  const marker = prompt.match(/===== Trang 1 =====/);
  if (!marker) return null;
  return prompt.slice(marker.index ?? 0);
}

// Heuristic: trích dữ liệu CV từ text thô thành Partial<CVData>.
function parseCVText(text: string): Partial<CVData> {
  const cv: Partial<CVData> = {};
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);

  // --- personalInfo ---
  const personalInfo: Record<string, unknown> = {};
  const fullName = lines.find((l) => /^[\p{L}]+(?:\s[\p{L}]+){1,3}$/u.test(l) && l.split(' ').length >= 2);
  if (fullName && !/^{|=====|@|www|http/i.test(fullName)) {
    personalInfo.fullName = fullName;
  }
  const email = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
  if (email) personalInfo.email = email[0];
  const phone = text.match(/(\+?\d[\d\s().-]{7,}\d)/);
  if (phone) personalInfo.phone = phone[1].trim();
  const github = text.match(/(?:github\.com\/|github:)[\w-]+/i);
  if (github) personalInfo.github = github[0].replace(/github\.com\//i, '').replace(/^github:/i, '');
  if (Object.keys(personalInfo).length) cv.personalInfo = personalInfo as unknown as CVData['personalInfo'];

  // --- skills (các dòng bullet ngắn / danh sách thường xuất hiện) ---
  const skillLines = lines
    .map((l) => l.replace(/^[-•●▪○•*]\s*/, ''))
    .filter((l) => l.length < 60 && /,\s/.test(l) && !/:$/.test(l));
  const skillNames = skillLines
    .flatMap((l) => l.split(','))
    .map((s) => s.trim())
    .filter((s) => /^[\w.#+]+$/.test(s) && s.length > 1);
  if (skillNames.length >= 3) {
    cv.skills = skillNames.slice(0, 20).map((name, i) => ({
      id: `pdf-skill-${Date.now()}-${i}`,
      name,
      level: 3,
    }));
  }

  // --- experience (dòng có tên công ty + ngày) ---
  const expLines = lines.filter((l) => /(20\d{2}|19\d{2})/.test(l) && /-|–|—/.test(l) && !/^=====|education|học vấn|kinh nghiệm/i.test(l));
  if (expLines.length) {
    cv.experience = expLines.slice(0, 6).map((l, i) => {
      const dateMatch = l.match(/(20\d{2})/g) || [];
      const company = l.replace(/[0-9].*$/, '').replace(/^\s*(?:-)+\s*/, '').trim();
      return {
        id: `pdf-exp-${Date.now()}-${i}`,
        company: company || `Công ty ${i + 1}`,
        position: '',
        startDate: dateMatch[0] || '',
        endDate: dateMatch[1] || '',
        description: '',
      };
    });
  }

  return cv;
}

export async function fakeAIAssist(prompt: string, context: AIContext): Promise<AIResponse> {
  // Nếu có API key Cohere → ưu tiên gọi API thật. Lỗi sẽ fallback heuristic bên dưới.
  if (hasCohereKey()) {
    try {
      return await cohereAIAssist(prompt, context);
    } catch (error) {
      console.warn('Cohere API failed, fallback to heuristic:', error);
    }
  }

  // Mô phỏng độ trễ mạng.
  await delay(600 + Math.random() * 600);

  // Nếu prompt chứa text CV (từ PDF) → chuyển thành JSON.
  const pdfText = detectPDFText(prompt);
  if (pdfText) {
    const cv = parseCVText(pdfText);
    return {
      kind: 'cv_json',
      text: 'Mình đã trích xuất thông tin từ CV của bạn. Hãy xem và chọn phần muốn áp dụng nhé!',
      cv,
    };
  }

  const p = (prompt || '').toLowerCase();
  const job = context.job ?? null;

  const asksAdvice = messageKeywords.some((k) => p.includes(k));
  const asksCV = CV_KEYWORDS.some((k) => p.includes(k));

  // Không có job được gửi và người dùng không yêu cầu sửa dữ liệu → tư vấn text.
  if (asksAdvice || (!job && asksCV && p.includes('?')) || (!asksCV && !job)) {
    return {
      kind: 'message',
      text: buildAdvice(context),
    };
  }

  // Trả về dữ liệu CV gợi ý (JSON) khi người dùng yêu cầu hoàn thiện/diền và có ngữ cảnh.
  const cv: Partial<CVData> = {};

  if (p.includes('summ') || p.includes('tóm tắt')) {
    cv.summary = job
      ? `Với hơn 3 năm kinh nghiệm, tôi chuyên ${job.title ? `về vị trí ${job.title}` : 'phát triển phần mềm'}, thành thạo ${job.technologies.slice(0, 4).join(', ') || 'các công nghệ hiện đại'}. Tôi mong muốn mang lại giá trị bền vững cho ${job.company || 'doanh nghiệp'} thông qua các giải pháp chất lượng, tối ưu hiệu suất và hợp tác hiệu quả trong team.`
      : 'Tôi là lập trình viên giàu nhiệt huyết, chăm chỉ và ham học hỏi. Luôn đặt chất lượng sản phẩm lên hàng đầu, chủ động cập nhật công nghệ mới và làm việc hiệu quả trong môi trường nhóm.';
  }
  if (p.includes('object') || p.includes('mục tiêu')) {
    cv.objective = job
      ? `Tìm kiếm vị trí ${job.title || 'phù hợp'} tại ${job.company || 'một môi trường chuyên nghiệp'} để áp dụng và phát triển chuyên môn ${job.technologies.slice(0, 3).join(', ') || ''}, đồng thời đóng góp tích cực vào mục tiêu chung của công ty.`
      : 'Mong muốn phát triển sự nghiệp trong lĩnh vực công nghệ, không ngừng nâng cao kỹ năng chuyên môn và đóng góp giá trị cho tổ chức.';
  }
  if (p.includes('skill') || p.includes('kỹ năng') || p.includes('hoàn')) {
    const existingNames = context.currentCV.skills.map((s) => s.name);
    const skills = job ? suggestSkills(job, existingNames) : [
      { name: 'JavaScript', level: 4 },
      { name: 'TypeScript', level: 3 },
      { name: 'React', level: 3 },
    ];
    // Merge với skills hiện tại + id mới.
    const skillInputs: { name: string; level?: number }[] = [
      ...existingNames.map((name) => ({ name })),
      ...skills,
    ];
    cv.skills = skillInputs
      .map((s) => ({ ...s, level: s.level ?? 3 }))
      .map((s, i) => ({ id: `ai-skill-${Date.now()}-${i}`, name: s.name, level: s.level }));
  }
  if (p.includes('project') || p.includes('dự án') || p.includes('project từ')) {
    const tech = job ? job.technologies : ['React', 'Node.js'];
    cv.projects = [
      {
        id: `ai-proj-${Date.now()}`,
        name: job ? `Hệ thống quản lý cho ${job.company || 'doanh nghiệp'}` : 'Website bán hàng',
        description: job
          ? `Xây dựng giải pháp phục vụ ${job.title || 'nghiệp vụ doanh nghiệp'}, đáp ứng yêu cầu ${job.keywords.slice(0, 3).join(', ') || 'chất lượng và hiệu suất'} tại ${job.company}.`
          : 'Xây dựng website bán hàng hoàn chỉnh với giỏ hàng, thanh toán và quản trị sản phẩm.',
        technologies: tech,
        link: '',
      },
    ];
  }

  return {
    kind: 'cv_json',
    text: 'Mình đã gợi ý một số phần để hoàn thiện CV của bạn. Hãy xem và chọn phần muốn áp dụng nhé!',
    cv,
  };
}

function buildAdvice(context: AIContext): string {
  const job = context.job;
  const lines: string[] = ['📌 Dựa trên ngữ cảnh hiện tại của bạn, một số gợi ý:'];

  if (job) {
    lines.push(`• Vị trí mục tiêu: ${job.title} tại ${job.company}`);
    lines.push(`• Bổ sung các kỹ năng ưu tiên: ${job.requiredSkills.slice(0, 5).join(', ')}`);
    lines.push(`• Nêu bật các từ khóa trong JD: ${job.keywords.slice(0, 5).join(', ')}`);
  } else {
    lines.push('• Gửi kèm "job đang active" để mình gợi ý CV khớp với công việc cụ thể hơn.');
  }
  lines.push('• Định lượng kết quả (VD: "giảm 30% thời gian load") thay vì chỉ liệt kê nhiệm vụ.');
  lines.push('• Bạn có thể yêu cầu: "Hoàn thiện tóm tắt", "Thêm skills phù hợp job", "Gợi ý project từ JD".');

  return lines.join('\n');
}

// ==================== AI Fix CV theo kết quả ATS ====================
// Wrapper: ưu tiên Cohere thật khi có key, luôn qua hướng dẫn review-import.
export async function fixCVForATS(input: ATSFixInput): Promise<AIResponse> {
  // Có key → gọi Cohere fix (heuristic bên trong nếu Cohere lỗi).
  if (hasCohereKey()) {
    try {
      return await cohereFixCVForATS(input);
    } catch (error) {
      console.warn('Cohere ATS Fix failed, fallback to heuristic:', error);
    }
  }

  // Fallback (không key): thêm missing skills còn thiếu vào CV.
  const existing = new Set(input.currentCV.skills.map((s) => s.name.toLowerCase()));
  const added: CVDataSkill[] = [];
  for (const name of input.ats.missingSkills) {
    const clean = name.trim();
    if (!clean || existing.has(clean.toLowerCase())) continue;
    existing.add(clean.toLowerCase());
    added.push({ id: `fix-${Date.now()}-${added.length}`, name: clean, level: 3, category: '' });
    if (added.length >= 10) break;
  }

  if (added.length === 0) {
    return { kind: 'message', text: 'CV hiện tại đã đủ các kỹ năng ATS gợi ý. Chưa có gì cần thêm.' };
  }

  return {
    kind: 'cv_json',
    text: 'AI đã thêm các kỹ năng còn thiếu (mặc định mức 3). Chọn phần bạn muốn áp dụng.',
    cv: { skills: [...input.currentCV.skills, ...added] },
  };
}

type CVDataSkill = { id: string; name: string; level?: number; category?: string };
