// src/utils/pdfText.ts
// Trích toàn bộ text từ file PDF trong trình duyệt dùng pdfjs-dist.
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
// Vite nhúng worker file (đường dẫn URL) để pdf.js chạy đúng.
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Cấu hình worker một lần.
if (!GlobalWorkerOptions.workerSrc) {
  GlobalWorkerOptions.workerSrc = workerUrl;
}

/**
 * Trích toàn bộ text từ file PDF, đánh dấu từng trang.
 * Trả về chuỗi text nếu trích được; null nếu PDF không có text (PDF scan/ảnh).
 */
export async function extractPdfText(file: File): Promise<string | null> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  const pageTexts: string[] = [];
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    // Ghép các item text theo vị trí để giữ thứ tự dòng.
    let lastY: number | null = null;
    let line = '';
    const lines: string[] = [];
    for (const item of content.items) {
      const str = 'str' in item ? String(item.str) : '';
      let itemY: number | null = null;
      if ('transform' in item && Array.isArray(item.transform)) {
        const t = item.transform as number[];
        if (typeof t[5] === 'number') itemY = t[5];
      }
      if (lastY !== null && itemY !== null && Math.abs(itemY - lastY) > 1.5) {
        lines.push(line);
        line = str;
      } else {
        line += (line ? ' ' : '') + str;
      }
      if (itemY !== null) lastY = itemY;
    }
    if (line) lines.push(line);

    pageTexts.push(`===== Trang ${pageNum} =====\n` + lines.join('\n'));
  }

  try {
    await loadingTask.destroy();
  } catch {
    // bỏ qua lỗi huỷ task.
  }

  const fullText = pageTexts.join('\n\n').trim();
  // Nếu gần như không có ký tự nào → PDF không có text (bản scan).
  const letters = (fullText.match(/[a-zA-ZÀ-ỹ0-9]/g) || []).length;
  return letters > 3 ? fullText : null;
}
