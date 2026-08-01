# cv-app

Ứng dụng web để tạo và quản lý CV (Curriculum Vitae) với nhiều tính năng như tạo CV theo mẫu, kiểm tra ATS, xuất PDF, gửi email, v.v.

## Công nghệ sử dụng

- **React** (^19.2.7)
- **TypeScript**
- **Vite** (^6.0.3)
- **Ant Design** (^6.5.3)
- **Redux Toolkit** (^2.12.0)
- **React-PDF** (^4.5.1)
- **React-Email** (^6.9.0)
- **@pranavraut033/ats-checker** (^2.0.0)
- **pdfjs-dist** (^6.2.108)
- **idb** (^8.0.3)
- **lucide-react** (^1.24.0)
- **@react-email/components** (^1.0.12)

## Cấu trúc thư mục chính

```
.
├── public/                  # Tài nguyên tĩnh (favicon, images)
├── src/
│   ├── assets/              # Hình ảnh, biểu tượng
│   ├── components/          # Các component React
│   │   ├── ai/              # AI prompt modal
│   │   ├── ats/             # ATS check drawer
│   │   ├── awards/          # Quản lý giải thưởng
│   │   ├── certifications/  # Quản lý chứng chỉ
│   │   ├── education/       # Quản lý học vấn
│   │   ├── hobbies/         # Quản lý sở thích
│   │   ├── import/          # Import CV
│   │   ├── jobs/            # Quản lý công việc
│   │   ├── languages/       # Quản lý ngôn ngữ
│   │   ├── pdf/             # Các template PDF
│   │   ├── personal/        # Thông tin cá nhân
│   │   ├── preview/         # Xem trước CV
│   │   ├── projects/        # Quản lý dự án
│   │   ├── skills/          # Quản lý kỹ năng
│   │   └── templates/       # Chọn template
│   ├── data/                # Dữ liệu mẫu (job profiles, skill templates, ...)
│   ├── hooks/               # Custom hooks (useATSCheck, useProjectEffect)
│   ├── layouts/             # Header, Footer
│   ├── services/            # AI service, email service, fake AI service
│   ├── store/               # Redux store (slices: cv, job, ui)
│   ├── types/               # TypeScript types
│   ├── utils/               # Các hàm tiện ích (storage, import, generate content, ...)
│   ├── App.tsx              # Component chính
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── .env.example             # Mẫu biến môi trường
├── .env.local               # Biến môi trường cục bộ (không commit)
├── index.html               # HTML entry
├── package.json             # Cấu hình npm
├── vite.config.ts           # Cấu hình Vite
├── tsconfig.json            # Cấu hình TypeScript
├── eslint.config.js         # Cấu hình ESLint
└── README.md                # Hướng dẫn cơ bản
```

## Tính năng chính

- **Tạo CV theo nhiều template**: Có sẵn các template như `charcoalCream`, `greenTimeline`, `mau72`, `minimal2col`, `orangeRight`, `rotterdam`.
- **Quản lý thông tin cá nhân**: Avatar, tên, email, số điện thoại, địa chỉ, v.v.
- **Quản lý học vấn, kinh nghiệm, dự án, kỹ năng, ngôn ngữ, sở thích, giải thưởng, chứng chỉ**.
- **Kiểm tra ATS**: Sử dụng `@pranavraut033/ats-checker` để phân tích CV theo tiêu chuẩn ATS.
- **Xuất PDF**: Sử dụng `@react-pdf/renderer` để tạo file PDF từ CV.
- **Gửi email**: Sử dụng `react-email` và `emailService` để gửi CV qua email.
- **AI hỗ trợ**: Có `cohereAIService` và `fakeAIService` để tạo nội dung gợi ý (dùng cho mô tả công việc, tóm tắt, v.v.).
- **Import CV**: Hỗ trợ import từ file (có thể là PDF hoặc JSON) thông qua `importCV.ts`.
- **Lưu trữ cục bộ**: Sử dụng `idb` (IndexedDB) và các `storage` utils để lưu dữ liệu người dùng.
- **Command Palette**: Tìm kiếm và điều hướng nhanh trong ứng dụng.

## Cách chạy dự án

1. Cài đặt dependencies:

   ```bash
   npm install
   ```

2. Tạo file `.env.local` từ `.env.example` và điền các biến cần thiết (nếu có).

3. Chạy môi trường phát triển:

   ```bash
   npm run dev
   ```

4. Build production:

   ```bash
   npm run build
   ```

5. Preview bản build:

   ```bash
   npm run preview
   ```

6. Lint code:

   ```bash
   npm run lint
   ```

## Ghi chú

- Dự án sử dụng **React 19** và **Vite 6**.
- Có sẵn các template PDF trong `src/components/pdf/templates/`.
- Các slice Redux nằm trong `src/store/slices/`.
- Các service AI nằm trong `src/services/`.
- Các hàm tiện ích nằm trong `src/utils/`.

---

*Tài liệu này được tạo tự động dựa trên cấu trúc dự án.*
