# Import CV từ PDF — trích text → AI → JSON → review → import

## Mục tiêu
Thêm chức năng import CV từ file PDF:
1. Dùng **pdfjs-dist** trích **tất cả text** từ PDF trong trình duyệt.
2. Gửi text cho **fake AI** (đã có) với schema → AI trả về **JSON CV chuẩn**.
3. Review-import JSON qua luồng AI hiện có (lenientImportCV) — nhắc người dùng import.

## Quyết định đã chốt
- Thư viện: **pdfjs-dist** (browser).
- Nơi đặt: **mở rộng `AIPromptModal`** hiện tại.
- Phản hồi AI: **trả JSON CV**, review-import tái dùng `lenientImportCV`.

## Thiết kế

### 1. Thêm dependency + util trích text PDF
- `npm install pdfjs-dist`.
- Tạo `src/utils/pdfText.ts`:
  - `extractPdfText(file: File): Promise<string>`
  - Dùng `import('pdfjs-dist')` + cấu hình worker (`GlobalWorkerOptions.workerSrc` trỏ tới PDFJS worker của pdfjs-dist, hoặc `disableWorker` nếu cần) để tránh lỗi worker trong Vite.
  - Lặp từng trang, dùng `page.getTextContent()` → gom các `item.str` thành text, thêm `\n\n` giữa các trang.
  - Trả toàn bộ text (đánh dấu trang: `===== Trang 1 =====\n...`).

### 2. Mở rộng `fakeAIService.ts`
- Thêm chế độ: khi prompt chứa text PDF (hoặc một flag `mode: 'pdf'`), fake AI **giải nén text thành JSON CV**:
  - Heuristic đơn giản từ văn bản: tìm các mục email/phone/address (personalInfo), các dòng title/company/date (experience/education), list dấu đầu dòng (skills), ...
  - Trả về `{ kind: 'cv_json', cv }` với dữ liệu trích được — **không cần AI thật**, chỉ quy tắc text→JSON cơ bản (fake).
  - Vì PDF text thường "bẩn", đầu ra có thể không đầy đủ → `lenientImportCV` bỏ qua phần không khớp, vẫn nhận phần trích được.
- Giữ nguyên `fakeAIAssist(prompt, context)`; thêm nhánh khi phát hiện text PDF dài / flag.

### 3. Mở rộng `AIPromptModal.tsx`
- Thêm nút **"Import PDF"** (`FileText`) cạnh textarea (cho phép chọn file .pdf).
- Khi chọn file:
  - Gọi `extractPdfText(file)`.
  - Tự động nhét text PDF vào prompt (prefix hướng dẫn: "Đây là CV từ PDF, hãy chuyển thành JSON theo schema..."), checkbox job vẫn dùng được.
  - Gọi `fakeAIAssist` → nhận cv_json → hiện **review panel** (giống flow AI có sẵn) → người dùng chọn phần import.
  - Nếu không trích được text (PDF scan không text) → thông báo.
- Loading state cho bước trích text + gọi AI.

### 4. (Tùy chọn) Nút import PDF ở App toolbar
- Có thể thêm entry "Import PDF" cạnh "Import CV" nếu muốn; mặc định nằm trong popup AI.

## Files
- `package.json`: thêm `pdfjs-dist`.
- `src/utils/pdfText.ts` (mới): extractPdfText.
- `src/services/fakeAIService.ts`: nhánh text-PDF → JSON.
- `src/components/ai/AIPromptModal.tsx`: nút Import PDF + xử lý.
- CSS (nếu cần) cho nút.

## Kiểm chứng
- `tsc -b`, `vite build` sạch.
- Luồng: mở popup AI → chọn file PDF → trích text → AI trả JSON → review → import.
- PDF không text (scan) → thông báo không trích được.

---

# Plan: ATS AI Fix feature

## Goal
Thêm nút **"AI Fix toàn diện"** trong màn ATS Check. Khi bấm, app gửi:
toàn bộ kết quả ATS (điểm, breakdown, matched/missing skills, suggestions) **+ job đang active
(title, công ty, requiredSkills, keywords, JD) + dữ liệu CV hiện tại** đến AI. AI trả về bản CV
đã được sửa/cải thiện để review từng mục rồi import vào CV.

## Approach (theo lựa chọn của user)
- **Một nút "AI Fix toàn diện" duy nhất** xuất hiện trong vùng kết quả ATS.
- **Gửi kèm job active** để AI hiểu yêu cầu công việc.
- Dùng lại luồng review-import sẵn có (giống `AIPromptModal`): AI trả `cv_json` →
  hiện danh sách section để tick chọn → Import phần đã chọn.

## Files to change

### 1. `src/services/cohereAIService.ts`
Thêm hàm `fixCVForATS(params)`:
- Nhận `job`, `atsResult`, `currentCV`.
- Build prompt đặc biệt: trình bày bảng điểm ATS + missing skills + suggestions, yêu cầu AI
  sửa summary/objective/skills/experience cho khớp job, trả `Partial<CVData>` (JSON).
- Có key Cohere → gọi API; không có key → fallback heuristic (thêm missing skills còn thiếu
  vào CV, không đụng nội dung khác).

### 2. `src/services/fakeAIService.ts`
Export hàm `fixCVForATS` wrapper gọi `cohereAIService.fixCVForATS` nếu có key,
ngược lại heuristic. (Tương tự pattern `fakeAIAssist`.)

### 3. `src/components/ats/ATSCheckDrawer.tsx`
- Lấy `cvData` (useAppSelector) + `activeJob` (đã có).
- Thêm state: `fixLoading`, `fixResult: AIResponse | null`, `selectedSections`.
- Sau khi `handleCheck` chạy xong, hiện thêm cụm **"AI Fix toàn diện"** (nút `Bot`/`Sparkles`).
  Bấm nút → gọi `fixCVForATS` với job + result ATS + cvData → nhận `AIResponse`.
- Nếu `cv_json`: hiện danh sách section (giống AIPromptModal) với checkbox → nút
  **"Import phần đã chọn"** → merge lenient + dispatch `setCVData` (dùng lại logic
  `withIds` + `lenientImportCV`).
- Nếu `message`: hiện gợi ý text trong Alert.

## Non-goals
- Không thêm nút fix riêng cho từng skill/suggestion (user chọn một nút toàn diện).
- Không tự ghi đổi CV mà không review (luôn qua bước review-import như AIPromptModal).

## Verification
- `npx tsc --noEmit` sạch.
- `npm run build` thành công.
- Mở ATS Check → check với JD + job active → bấm "AI Fix" → xem phần gợi ý → Import.
