// src/utils/importCV.ts
// Import dữ liệu CV từ JSON theo kiểu "lenient": nhận những dữ liệu khớp,
// bỏ qua dữ liệu sai/thiếu, và chỉ cảnh báo — không chặn import.
import { defaultCVData } from '../data/default';
import type { CVData } from '../types';

export interface ImportResult {
  data: CVData;
  warnings: string[];
}

// Chỉ copy field string từ source nếu giá trị là string (bỏ qua dữ liệu lạ).
function pickString(target: Record<string, unknown>, source: unknown, key: string): void {
  const v = (source as Record<string, unknown>)?.[key];
  if (typeof v === 'string') {
    target[key] = v;
  }
}

// Chuyển item thô thành dạng chuẩn và sinh cảnh báo nếu thiếu các field bắt buộc.
function normalizeItem<T extends Record<string, unknown>>(
  raw: unknown,
  idAlert: string,
  required: string[],
  map: (acc: Record<string, unknown>, v: unknown) => void,
  warnings: string[]
): T | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    warnings.push(`Skipped một mục không hợp lệ (${idAlert})`);
    return null;
  }
  const src = raw as Record<string, unknown>;
  const acc: Record<string, unknown> = {
    id: typeof src.id === 'string' && src.id ? src.id : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  };
  map(acc, src);

  // Cảnh báo thiếu field bắt buộc.
  for (const key of required) {
    if (!(key in src)) {
      warnings.push(`${idAlert}: thiếu field "${key}"`);
    }
  }
  return acc as T;
}

function pickStringArray(source: unknown): string[] {
  return Array.isArray(source)
    ? source.filter((v) => typeof v === 'string') as string[]
    : [];
}

export function lenientImportCV(parsed: unknown, base: CVData = defaultCVData): ImportResult {
  const warnings: string[] = [];
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { data: base, warnings: ['File không chứa object dữ liệu CV hợp lệ'] };
  }
  const src = parsed as Record<string, unknown>;

  // personalInfo
  const personalInfo = { ...base.personalInfo };
  if (src.personalInfo && typeof src.personalInfo === 'object') {
    const pi = src.personalInfo as Record<string, unknown>;
    pickString(personalInfo, pi, 'fullName');
    pickString(personalInfo, pi, 'title');
    pickString(personalInfo, pi, 'email');
    pickString(personalInfo, pi, 'phone');
    pickString(personalInfo, pi, 'address');
    pickString(personalInfo, pi, 'website');
    pickString(personalInfo, pi, 'linkedin');
    pickString(personalInfo, pi, 'github');
    pickString(personalInfo, pi, 'avatar');
    pickString(personalInfo, pi, 'birthdate');
    pickString(personalInfo, pi, 'gender');
  } else {
    warnings.push('Không nhận được thông tin cá nhân (personalInfo)');
  }

  // summary / objective / selectedLanguage
  const summary = typeof src.summary === 'string' ? src.summary : (() => {
    if ('summary' in src) warnings.push('Bỏ qua summary (không phải chuỗi)');
    return base.summary;
  })();
  const objective = typeof src.objective === 'string' ? src.objective : (() => {
    if ('objective' in src) warnings.push('Bỏ qua objective (không phải chuỗi)');
    return base.objective;
  })();
  const selectedLanguage = src.selectedLanguage === 'vi' || src.selectedLanguage === 'en'
    ? src.selectedLanguage
    : base.selectedLanguage;

  // Các collection. Nếu thiếu array → giữ dữ liệu gốc; nếu không phải array → cảnh báo.
  const mapCollection = <T,>(
    key: keyof CVData,
    raw: unknown,
    mapper: (item: unknown, i: number) => T | null
  ): T[] => {
    const fallback = base[key] as unknown as T[];
    if (raw === undefined) return fallback;
    if (!Array.isArray(raw)) {
      warnings.push(`Bỏ qua "${key}": không phải mảng`);
      return fallback;
    }
    const out: T[] = [];
    raw.forEach((item, i) => {
      const norm = mapper(item, i);
      if (norm) out.push(norm);
    });
    return out;
  };

  const mapEducation = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `education[${i}]`, ['institution', 'degree'], (a, v) => {
      pickString(a, v, 'institution');
      pickString(a, v, 'degree');
      pickString(a, v, 'field');
      pickString(a, v, 'startDate');
      pickString(a, v, 'endDate');
      pickString(a, v, 'description');
    }, warnings
  );

  const mapExperience = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `experience[${i}]`, ['company', 'position', 'description'], (a, v) => {
      pickString(a, v, 'company');
      pickString(a, v, 'position');
      pickString(a, v, 'startDate');
      pickString(a, v, 'endDate');
      pickString(a, v, 'description');
      if (Array.isArray((v as Record<string, unknown>)?.achievements)) {
        (a as Record<string, unknown>).achievements = pickStringArray((v as Record<string, unknown>)?.achievements);
      }
    }, warnings
  );

  const mapSkill = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `skills[${i}]`, ['name'], (a, v) => {
      pickString(a, v, 'name');
      pickString(a, v, 'category');
      const lvl = (v as Record<string, unknown>)?.level;
      if (typeof lvl === 'number') (a as Record<string, unknown>).level = lvl;
      else if ('level' in (v as Record<string, unknown>)) warnings.push(`skills[${i}]: bỏ qua level (không phải số)`);
    }, warnings
  );

  const mapProject = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `projects[${i}]`, ['name', 'description'], (a, v) => {
      pickString(a, v, 'name');
      pickString(a, v, 'description');
      pickString(a, v, 'link');
      if (Array.isArray((v as Record<string, unknown>)?.technologies)) {
        (a as Record<string, unknown>).technologies = pickStringArray((v as Record<string, unknown>)?.technologies);
      }
    }, warnings
  );

  const mapCertification = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `certifications[${i}]`, ['name'], (a, v) => {
      pickString(a, v, 'name');
      pickString(a, v, 'issuer');
      pickString(a, v, 'date');
      pickString(a, v, 'expiryDate');
      pickString(a, v, 'credentialId');
      pickString(a, v, 'url');
    }, warnings
  );

  const mapAward = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `awards[${i}]`, ['name'], (a, v) => {
      pickString(a, v, 'name');
      pickString(a, v, 'organizer');
      pickString(a, v, 'year');
      pickString(a, v, 'description');
    }, warnings
  );

  const mapLanguage = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `languages[${i}]`, ['name'], (a, v) => {
      pickString(a, v, 'name');
      pickString(a, v, 'certificate');
      pickString(a, v, 'score');
      const lvl = (v as Record<string, unknown>)?.level;
      if (typeof lvl === 'string') (a as Record<string, unknown>).level = lvl;
      else if ('level' in (v as Record<string, unknown>)) warnings.push(`languages[${i}]: bỏ qua level (không hợp lệ)`);
    }, warnings
  );

  const mapHobby = (item: unknown, i: number) => normalizeItem<Record<string, unknown> & { id: string }>(
    item, `hobbies[${i}]`, ['name'], (a, v) => {
      pickString(a, v, 'name');
      pickString(a, v, 'icon');
      pickString(a, v, 'description');
    }, warnings
  );

  const data: CVData = {
    personalInfo,
    summary,
    objective,
    selectedLanguage: selectedLanguage as CVData['selectedLanguage'],
    education: mapCollection('education', src.education, mapEducation) as unknown as CVData['education'],
    experience: mapCollection('experience', src.experience, mapExperience) as unknown as CVData['experience'],
    skills: mapCollection('skills', src.skills, mapSkill) as unknown as CVData['skills'],
    projects: mapCollection('projects', src.projects, mapProject) as unknown as CVData['projects'],
    certifications: mapCollection('certifications', src.certifications, mapCertification) as unknown as CVData['certifications'],
    awards: mapCollection('awards', src.awards, mapAward) as unknown as CVData['awards'],
    languages: mapCollection('languages', src.languages, mapLanguage) as unknown as CVData['languages'],
    hobbies: mapCollection('hobbies', src.hobbies, mapHobby) as unknown as CVData['hobbies'],
  };

  return { data, warnings };
}
