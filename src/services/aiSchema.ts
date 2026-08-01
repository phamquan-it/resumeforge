// src/services/aiSchema.ts
// Mô tả cấu trúc CVData dùng làm schema cho AI.
/** Mô tả cấu trúc CVData để đưa vào prompt cho AI. */
export function buildSchemaDescription(): string {
  return `STRUCTURE CỦA CV (JSON):
{
  "personalInfo": { "fullName": string, "title": string, "email": string, "phone": string, "address": string, "website"?: string, "linkedin"?: string, "github"?: string, "birthdate"?: string, "gender"?: string },
  "summary": string,
  "objective": string,
  "education": Array<{ "id": string, "institution": string, "degree": string, "field": string, "startDate": string, "endDate": string, "description"?: string }>,
  "experience": Array<{ "id": string, "company": string, "position": string, "startDate": string, "endDate": string, "description": string, "achievements"?: string[] }>,
  "skills": Array<{ "id": string, "name": string, "level"?: number, "category"?: string }>,
  "projects": Array<{ "id": string, "name": string, "description": string, "technologies": string[], "link"?: string }>,
  "certifications": Array<{ "id": string, "name": string, "issuer": string, "date"?: string }>,
  "awards": Array<{ "id": string, "name": string, "organizer"?: string, "year"?: string }>,
  "languages": Array<{ "id": string, "name": string, "level"?: string }>,
  "hobbies": Array<{ "id": string, "name": string }>
}`;
}
