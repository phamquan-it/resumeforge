# Hướng dẫn thêm một mẫu (template) CV mới

Tài liệu này hướng dẫn **từng bước** để thêm một mẫu CV mới vào CV Creator Pro.
Tham khảo 2 mẫu mới nhất đã làm: `classic` (Classic Editorial) và `emily` (Emily Navy & Gold).

> **Nguyên tắc trước khi bắt đầu:** Mỗi template có một **render component riêng** trong
> `src/components/pdf/templates/`. Mình **không** sửa các template có sẵn, mà **thêm mới** một
> component độc lập rồi đăng ký nó vào 3 nơi (types + dispatch + selector). Phần `pdf/styles.ts`
> và các template khác giữ nguyên.

---

## Các bước thực hiện

| # | Bước | File |
|---|------|------|
| 1 | Tạo render component | `src/components/pdf/templates/<ten>.tsx` |
| 2 | Thêm id vào union `TemplateType` | `src/types/template.types.ts` |
| 3 | Thêm metadata vào mảng `templates` | `src/types/template.types.ts` |
| 4 | Đăng ký render trong bộ dispatch | `src/components/PDFdocument.tsx` |
| 5 | Thêm nhãn layout trong selector | `src/components/templates/TemplateSelector.tsx` |
| 6 | Kiểm tra build | terminal |

---

## Sinh template bằng AI (prompt mẫu) ✨

Thay vì tự viết tay, bạn có thể dùng AI (Claude, ChatGPT...) để **sinh ra render component**
ngay từ mô tả bố cục. Cách dùng: copy một prompt bên dưới, dán mô tả bố cục của bạn vào,
nhận code TSX rồi dán vào file `src/components/pdf/templates/<ten>.tsx`, sau đó vẫn hoàn tất
các **Bước 2 → 6** bên dưới.

### Prompt đề xuất (copy & dán)

```text
Bạn là chuyên gia viết component React-PDF (@react-pdf/renderer).

Hãy tạo cho tôi một render component TSX cho một mẫu CV mới theo mô tả bố cục bên dưới.
TUÂN THỦ NGHIÊM NGẶT các yêu cầu sau:

1. Export named: `render<Name>Layout(data: CVData, theme?: CVThemeColors | null)`
   (thay <Name> bằng tên mẫu, VD Mary → renderMaryLayout).
2. Import từ các đường dẫn có sẵn:
   - `import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer'`
   - `import type { CVData, Skill } from '../../../types'`
   - `import { formatDate, safeText } from '../helpers'`
   - `import type { CVThemeColors } from '../../../types/template.types'`
3. Định nghĩa hàm `get<Name>Styles(theme?)` trả `StyleSheet.create({...})`, trong đó màu:
   - dùng `theme.primary` / `theme.accent` nếu có theme, ngược lại dùng màu mặc định của mẫu.
4. Trong `render<Name>Layout`, destructure dữ liệu từ `data`:
   `personalInfo, summary, objective, education, experience, skills` và tuỳ ý
   `projects, certifications, awards, languages, hobbies`.
5. Mọi chuỗi dữ liệu đều bọc bằng `safeText(...)` (tránh undef/null); ngày dùng `formatDate(...)`.
6. Nhãn mục viết bằng TIẾNG ANH (Skills, Experience, Education, Projects, ...).
7. Trả về `<Document><Page size="A4" style={s.page}>...</Page></Document>`.
8. KHÔNG khai báo biến thừa không dùng (tsc sẽ lỗi), KHÔNG import thư viện bên ngoài, KHÔNG
   dùng font lạ ngoài 'Helvetica' (sans) hoặc 'Times-...' (serif) có sẵn trong PDF.

MÔ TẢ BỐ CỤC:
[PASTE MÔ TẢ CỦA BẠN VÀO ĐÂY — càng chi tiết càng tốt:
  header ra sao, bao nhiêu cột, mỗi cột có mục gì, màu, cỡ chữ, cách ngắt mục...]

Chỉ trả về code TSX, không giải thích.
```

### Ví dụ "prompt + mô tả" đã dùng thực tế

Hai mẫu `classic` và `emily` trong dự án được sinh từ kiểu prompt này, nhồi mô tả chi tiết
(như: *"header navy rộng, tên chữ vàng canh giữa, cột trái Contact/Skills/Languages..., thanh đo
kỹ năng..."*). Bạn có thể mở `src/components/pdf/templates/emily.tsx` để xem code AI đó trông thế nào.

### Sau khi nhận code AI

1. Dán code vào `src/components/pdf/templates/<ten>.tsx`.
2. Chỉnh giá trị màu mặc định + thêm/đổi nhãn cho khớp ý.
3. Vẫn làm đủ **Bước 2 → 6** (đăng ký types, templates, dispatch, selector) để mẫu hoạt động.
4. Chạy `npx tsc --noEmit` — AI đôi khi sinh biến thừa hoặc thiếu import; sửa theo lỗi nếu có.

> 💡 Nếu mô tả quá dài, AI có thể sinh sai tỉ lệ cột/cỡ chữ → bạn tự chỉnh trong
> `get<Name>Styles` sau khi xem trước.

---

## Bước 1 — Tạo render component (file mới)

Tạo file `src/components/pdf/templates/<ten>.tsx` theo mẫu dưới đây.
Thay placeholder `<Name>` (VD `MyTemplate`) và tên file tuỳ ý.

```tsx
// src/components/pdf/templates/myTemplate.tsx
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { CVData, Skill } from '../../../types';
import { formatDate, safeText } from '../helpers';
import type { CVThemeColors } from '../../../types/template.types';

// ====== <NAME> TEMPLATE ======
const getStyles = (theme?: CVThemeColors | null) => {
  // Màu khi người dùng tuỳ chỉnh (qua "Mẫu") hoặc màu mặc định.
  const c = theme
    ? { primary: theme.primary, accent: theme.accent }
    : { primary: '#1a1a2e', accent: '#eab308' };
  return StyleSheet.create({
    page: { fontFamily: 'Helvetica', fontSize: 9, backgroundColor: '#ffffff', padding: 32 },
    // ... định nghĩa các style của bạn
  });
};

export function renderMyTemplate(data: CVData, theme?: CVThemeColors | null) {
  const s = getStyles(theme);
  const { personalInfo, summary, education, experience, skills } = data;
  // projects, certifications, awards, languages, hobbies cũng nằm trong `data`.

  return (
    <Document>
      <Page size="A4" style={s.page}>
        <Text>{safeText(personalInfo.fullName)}</Text>
        {/* ... nội dung bố cục của bạn */}
      </Page>
    </Document>
  );
}

export default renderMyTemplate;
```

### Ghi chú quan trọng
- **Bắt buộc export named** `renderMyTemplate(data, theme)`. `PDFdocument.tsx` sẽ gọi hàm này.
- Helper `safeText` dùng cho mọi chuỗi dữ liệu (tránh null/undefined).
- Helper `formatDate` định dạng ngày theo `en-US` (VD `Mar 2022`).
- Nhãn mục nên dùng **tiếng Anh** (Skills, Experience, Education...) — dự án đã nhất quán như vậy.
- Có thể thêm `Image` nếu cần hiện avatar (`personalInfo.avatar`).
- Xem dữ liệu có sẵn: `src/types/index.ts` (giao diện `CVData`, `Skill`, ...).

---

## Bước 2 — Thêm id vào union `TemplateType`

File: `src/types/template.types.ts` (dòng ~3)

Thêm `'myTemplate'` vào cuối union:

```ts
export type TemplateType =
  | 'minimal2col' | 'rotterdam' | 'mau72' | 'greenTimeline'
  | 'charcoalCream' | 'orangeRight' | 'classic' | 'emily'
  | 'myTemplate';
```

---

## Bước 3 — Thêm metadata vào mảng `templates`

File: `src/types/template.types.ts`

Thêm một object vào cuối mảng `templates` (sau mẫu `emily`):

```ts
{
  id: 'myTemplate',
  name: 'Tên mẫu của bạn',
  description: 'Mô tả ngắn về bố cục / phong cách',
  icon: '✨',                    // 1 emoji làm biểu tượng trong danh sách mẫu
  preview: '/templates/myTemplate.png',  // (tùy chọn) ảnh thumbnail — xem ghi chú B3*
  layout: 'two-column',          // 'single' | 'two-column' | 'three-column'
  colors: {
    primary: '#000000',
    secondary: '#6b7280',
    accent: '#eab308',
    background: '#ffffff',
    text: '#111111',
    sidebar: '#ffffff',
  },
}
```

> **Ghi chú B3\*:** Trường `preview` hiện **chưa** được UI tải ảnh — `TemplateSelector` tự vẽ
> hộp xem trước từ `colors`. Do đó bạn **không bắt buộc** phải có file PNG tương ứng; để giá trị
> tượng trưng là được.

---

## Bước 4 — Đăng ký render trong bộ dispatch

File: `src/components/PDFdocument.tsx`

**4a. Thêm import** (gần các import template khác, khoảng dòng 12–25):

```ts
import { renderMyTemplate } from './pdf/templates/myTemplate';
```

**4b. Thêm nhánh dispatch** (trong hàm `PDFDocument`, sau các khối `if (templateId === ...)` hiện tại):

```ts
// ===== My Template — dedicated layout =====
if (templateId === 'myTemplate') {
  return renderMyTemplate(data, colors);
}
```

---

## Bước 5 — Thêm nhãn layout trong selector

File: `src/components/templates/TemplateSelector.tsx`

Trong object `layoutLabels` (dòng ~90), thêm một dòng:

```ts
const layoutLabels: Record<string, string> = {
  // ... các mẫu cũ
  'emily': '💼 Navy & Gold 2 cột',
  'myTemplate': '✨ Tên mẫu của bạn',
};
```

Bước này chỉ thêm nhãn hiển thị; mẫu mới sẽ tự xuất hiện trong lưới chọn vì đã có trong `templates`.

---

## Bước 6 — Kiểm tra build

Chạy trong terminal (thư mục gốc dự án):

```bash
npx tsc --noEmit     # kiểm tra kiểu TypeScript
npm run build        # build production
```

Cả hai phải sạch (không có lỗi đỏ). Lưu ý: `tsc` sẽ **báo lỗi** nếu render component có biến
khai báo nhưng không dùng (VD `hobbies` tách ra mà không render) — hãy bỏ biến thừa hoặc dùng nó.

---

## Cách kiểm tra kết quả nhanh

1. Chạy app: `npm run dev`.
2. Bấm nút **"Mẫu"** trên header → mẫu mới xuất hiện trong lưới.
3. Chọn mẫu → bấm **"Xem trước"** (cần có ít nhất họ tên) → kiểm tra bố cục.
4. Bấm **"PDF"** để xuất thử file.

> 💡 Mẹo debug bố cục PDF: có thể render thử component ra file trong Node bằng `@react-pdf/renderer`
> (xem cách mình đã làm: bundle `esbuild` component rồi `renderToFile(...)`), rồi dùng `pdftoppm`
> để xem thành hình. Chi tiết tuỳ chọn, không bắt buộc.

---

## Tóm tắt checklist

- [ ] Render component ở `src/components/pdf/templates/`
- [ ] Thêm id vào union `TemplateType`
- [ ] Thêm object vào mảng `templates`
- [ ] Import + dispatch trong `PDFdocument.tsx`
- [ ] Thêm nhãn trong `layoutLabels` của `TemplateSelector.tsx`
- [ ] `npx tsc --noEmit` + `npm run build` sạch
- [ ] Kiểm tra trực quan khi chọn mẫu + xem trước + xuất PDF
