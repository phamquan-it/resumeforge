// src/types/template.types.ts

export type TemplateType =
  | "minimal2col"
  | "rotterdam"
  | "mau72"
  | "greenTimeline"
  | "charcoalCream"
  | "orangeRight"
  | "classic"
  | "emily"
  | "minimalist"
  | "professional"
  | "navyColumn"
  | "pastelFrame";

/**
 * Màu do người dùng cấu hình cho CV.
 * - primary: màu chính (tên, tiêu đề chữ, đường nhấn chữ)
 * - accent:  màu nhấn (thanh tiêu đề, bullet, icon, skill bar)
 * `null` / bỏ qua = dùng màu nhúng sẵn của từng template.
 */
export interface CVThemeColors {
  primary: string;
  accent: string;
}

/** Mặc định: dùng màu gốc của template. */
export const DEFAULT_CV_THEME: CVThemeColors | null = null;

export interface CVColorPreset {
  id: string;
  name: string;
  primary: string;
  accent: string;
}

// Các bảng màu mẫu (cặp màu chính + màu nhấn hài hòa, hợp phong cách doanh nghiệp).
export const cvColorPresets: CVColorPreset[] = [
  { id: "navy-red", name: "Navy · Đỏ", primary: "#1c3a5a", accent: "#d94f2b" },
  {
    id: "green-gold",
    name: "Xanh lá · Vàng",
    primary: "#14633f",
    accent: "#d99a2b",
  },
  {
    id: "blue-orange",
    name: "Xanh dương · Cam",
    primary: "#1f5f8b",
    accent: "#e8721e",
  },
  {
    id: "purple-pink",
    name: "Tím · Hồng",
    primary: "#4a2b74",
    accent: "#c8399a",
  },
  {
    id: "teal-navy",
    name: "Ngọc lam · Navy",
    primary: "#0f4c5c",
    accent: "#1c3a5a",
  },
  {
    id: "slate-amber",
    name: "Xám chì · Hổ phách",
    primary: "#37474f",
    accent: "#e0a63c",
  },
  {
    id: "maroon-gold",
    name: "Rượu vang · Vàng",
    primary: "#7a1f2b",
    accent: "#c9a227",
  },
  {
    id: "black-red",
    name: "Đen · Đỏ tươi",
    primary: "#1a1a1a",
    accent: "#d43a2f",
  },
];

export interface Template {
  id: TemplateType;
  name: string;
  description: string;
  icon: string;
  preview: string;
  layout: "single" | "two-column" | "three-column";
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    sidebar?: string;
  };
}

export const templates: Template[] = [
  {
    id: "minimal2col",
    name: "Tối giản 2 cột",
    description: "Bố cục 2 cột bất đối xứng, tối giản, nhấn vàng",
    icon: "◻️",
    preview: "/templates/minimal2col.png",
    layout: "two-column",
    colors: {
      primary: "#000000",
      secondary: "#6b7280",
      accent: "#eab308",
      background: "#ffffff",
      text: "#111111",
      sidebar: "#ffffff",
    },
  },
  {
    id: "rotterdam",
    name: "Rotterdam",
    description: "Phong cách editorial, 2 cột bất đối xứng, đậm chất ấn phẩm",
    icon: "📰",
    preview: "/templates/rotterdam.png",
    layout: "two-column",
    colors: {
      primary: "#343536",
      secondary: "#8a8177",
      accent: "#b85c3c",
      background: "#ffffff",
      text: "#343536",
      sidebar: "#e3d5c8",
    },
  },
  {
    id: "mau72",
    name: "Mẫu 72",
    description:
      "Header xanh lá nổi bật cùng thanh đo kỹ năng, hiện đại theo tham chiếu timviec",
    icon: "💚",
    preview: "/templates/mau72.png",
    layout: "two-column",
    colors: {
      primary: "#0f4c3c",
      secondary: "#2c7a62",
      accent: "#f2a900",
      background: "#ffffff",
      text: "#22312c",
      sidebar: "#f2f7f4",
    },
  },
  {
    id: "greenTimeline",
    name: "Xanh lá Timeline",
    description:
      "CV doanh nghiệp hiện đại, 2 cột bất đối xứng, tiêu đề gắn viên thuốc trên đường timeline",
    icon: "🌿",
    preview: "/templates/greenTimeline.png",
    layout: "two-column",
    colors: {
      primary: "#1e5631",
      secondary: "#3a7d44",
      accent: "#4a9d5c",
      background: "#ffffff",
      text: "#1a1a1a",
      sidebar: "#f2f2f2",
    },
  },
  {
    id: "charcoalCream",
    name: "Xám Kem Cam",
    description:
      "CV hiện đại 2 cột, header ngang + cột phải xám đậm, tông kem – cam nhấn",
    icon: "🧡",
    preview: "/templates/charcoalCream.png",
    layout: "two-column",
    colors: {
      primary: "#33302e",
      secondary: "#f3efe6",
      accent: "#e07a3f",
      background: "#ffffff",
      text: "#2b2b2b",
      sidebar: "#33302e",
    },
  },
  {
    id: "orangeRight",
    name: "Cam lệch phải",
    description:
      "2 cột lệch phải, thanh tiêu đề bo tròn màu cam + chấm trắng, hồ sơ cá nhân bên phải",
    icon: "🟠",
    preview: "/templates/orangeRight.png",
    layout: "two-column",
    colors: {
      primary: "#000000",
      secondary: "#e8721e",
      accent: "#f28c38",
      background: "#ffffff",
      text: "#1a1a1a",
      sidebar: "#ffffff",
    },
  },
  {
    id: "classic",
    name: "Classic Editorial",
    description:
      "2 cột editorial, chữ hoa in đậm, đường kẻ dọc + chấm tròn rỗng, header rộng với ảnh tròn",
    icon: "📜",
    preview: "/templates/classic.png",
    layout: "two-column",
    colors: {
      primary: "#111111",
      secondary: "#555555",
      accent: "#111111",
      background: "#ffffff",
      text: "#2b2b2b",
      sidebar: "#ffffff",
    },
  },
  {
    id: "emily",
    name: "Emily Navy & Gold",
    description:
      "Header navy rộng + vàng đồng nhấn, serif, 2 cột với thanh đo kỹ năng/ngôn ngữ, phân mục bằng đường kẻ xám",
    icon: "💼",
    preview: "/templates/emily.png",
    layout: "two-column",
    colors: {
      primary: "#1b2a4a",
      secondary: "#555555",
      accent: "#c9a227",
      background: "#ffffff",
      text: "#2b2b2b",
      sidebar: "#ffffff",
    },
  },
  // src/types/template.types.ts
  {
    id: "minimalist",
    name: "Minimalist",
    description:
      "Một cột tối giản với đường kẻ phân chia rõ ràng, phong cách serif thanh lịch",
    icon: "📄",
    preview: "/templates/minimalist.png",
    layout: "single",
    colors: {
      primary: "#000000",
      secondary: "#4a4a4a",
      accent: "#000000",
      background: "#ffffff",
      text: "#111111",
      sidebar: "#ffffff",
    },
  },
  {
    id: "professional",
    name: "Professional",
    description: "2 cột với timeline kết nối, gạch chân ngắn, bullet rỗng",
    icon: "📊",
    preview: "/templates/professional.png",
    layout: "two-column",
    colors: {
      primary: "#000000",
      secondary: "#666666",
      accent: "#000000",
      background: "#ffffff",
      text: "#111111",
      sidebar: "#ffffff",
    },
  },
  {
    id: "navyColumn",
    name: "Navy Right Column",
    description: "2 cột: Trái trắng (main content) + Phải navy (contact, progress bar skills ô vuông, certificates)",
    icon: "🌿",
    preview: "/templates/navyColumn.png",
    layout: "two-column",
    colors: {
      primary: "#1b2a4a",
      secondary: "#4b5563",
      accent: "#c9a227",
      background: "#ffffff",
      text: "#1a1a1a",
      sidebar: "#1b2a4a",
    },
  },
  {
    id: "pastelFrame",
    name: "Pastel Frame",
    description: "2 cột bất đối xứng: Cột hẹp trái tiêu đề gạch chân kép + Cột phải rộng nằm trong khung viền pastel vàng cam",
    icon: "🖼️",
    preview: "/templates/pastelFrame.png",
    layout: "two-column",
    colors: {
      primary: "#1e293b",
      secondary: "#64748b",
      accent: "#f59e0b",
      background: "#fdfbf7",
      text: "#334155",
      sidebar: "#ffffff",
    },
  },
];

// ==================== CUSTOM LAYOUT (grid + style) ====================
// Bố cục dựng từ generic renderer, không thuộc 6 mẫu có sẵn.

/** Cách sắp cột (grid). */
export type CustomGrid = "single" | "two-left" | "two-right" | "three";

/** Id của một style có sẵn. */
export type CustomStyleId = "clean" | "rounded" | "bold";

/** Định nghĩa một style (tổ hợp màu nhấn + bo tròn + đường ngăn cách). */
export interface CustomStyle {
  id: CustomStyleId;
  name: string;
  accent: string;
  rounded: boolean;
  boldSections: boolean;
  emoji: boolean;
}

/** Các style có sẵn để chọn. */
export const customLayoutStyles: CustomStyle[] = [
  {
    id: "clean",
    name: "Sạch sẽ",
    accent: "#2563eb",
    rounded: false,
    boldSections: true,
    emoji: true,
  },
  {
    id: "rounded",
    name: "Bo tròn nhẹ nhàng",
    accent: "#0d9488",
    rounded: true,
    boldSections: false,
    emoji: true,
  },
  {
    id: "bold",
    name: "Đậm cá tính",
    accent: "#d43a2f",
    rounded: true,
    boldSections: true,
    emoji: false,
  },
];

export const customGridLabels: Record<CustomGrid, string> = {
  single: "📄 1 cột",
  "two-left": "📊 2 cột (sidebar trái)",
  "two-right": "📊 2 cột (sidebar phải)",
  three: "🗂 3 cột",
};

/** Một mẫu custom layout đã lưu. Id dùng tiền tố 'custom:' để phân biệt với template có sẵn. */
export interface CustomLayoutConfig {
  id: string; // 'custom:<slug>'
  name: string;
  grid: CustomGrid;
  style: CustomStyleId;
}
