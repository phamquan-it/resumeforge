// src/store/slices/rulesSlice.ts
// Quản lý danh sách "AI rules" — các quy tắc/tiêu chí mà user muốn AI tuân theo
// khi hoàn thiện CV hoặc fix ATS (VD: "nhấn mạnh sử dụng công cụ AI, kỹ năng hệ thống").
// Có CRUD đầy đủ + bật/tắt từng rule, lưu bền vững ở localStorage.
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const AIRULES_STORAGE_KEY = 'cv_ai_rules';

export interface AIRule {
  id: string;
  content: string;
  enabled: boolean;
}

const DEFAULT_RULES: AIRule[] = [
  {
    id: 'default-ai-tools',
    content: 'Nhấn mạnh kinh nghiệm sử dụng công cụ AI và các kỹ năng hệ thống (system thinking) vào mô tả CV.',
    enabled: true,
  },
];

/** Đọc danh sách rules đã lưu từ localStorage. */
function readStoredRules(): AIRule[] {
  try {
    const raw = localStorage.getItem(AIRULES_STORAGE_KEY);
    if (!raw) return DEFAULT_RULES;
    const parsed = JSON.parse(raw) as AIRule[];
    if (Array.isArray(parsed)) {
      // Lọc bỏ những mục không hợp lệ, đảm bảo mỗi mục có id + content.
      return parsed.filter(
        (r) => r && typeof r.id === 'string' && typeof r.content === 'string'
      );
    }
    return DEFAULT_RULES;
  } catch {
    return DEFAULT_RULES;
  }
}

interface RulesState {
  rules: AIRule[];
}

const initialState: RulesState = {
  rules: readStoredRules(),
};

/** Ghi danh sách rules hiện tại xuống localStorage. */
function persistRules(rules: AIRule[]): void {
  try {
    localStorage.setItem(AIRULES_STORAGE_KEY, JSON.stringify(rules));
  } catch {
    // bỏ qua lỗi lưu trữ
  }
}

const rulesSlice = createSlice({
  name: 'rules',
  initialState,
  reducers: {
    addRule: (state, action: PayloadAction<string>) => {
      const content = action.payload.trim();
      if (!content) return;
      state.rules.push({ id: `rule-${Date.now()}-${state.rules.length}`, content, enabled: true });
      persistRules(state.rules);
    },
    updateRule: (state, action: PayloadAction<{ id: string; content: string }>) => {
      const rule = state.rules.find((r) => r.id === action.payload.id);
      if (!rule) return;
      const content = action.payload.content.trim();
      if (!content) return;
      rule.content = content;
      persistRules(state.rules);
    },
    removeRule: (state, action: PayloadAction<string>) => {
      state.rules = state.rules.filter((r) => r.id !== action.payload);
      persistRules(state.rules);
    },
    toggleRule: (state, action: PayloadAction<string>) => {
      const rule = state.rules.find((r) => r.id === action.payload);
      if (!rule) return;
      rule.enabled = !rule.enabled;
      persistRules(state.rules);
    },
    reorderRules: (state, action: PayloadAction<string[]>) => {
      // action.payload = danh sách id theo thứ tự mới.
      const map = new Map(state.rules.map((r) => [r.id, r]));
      state.rules = action.payload
        .map((id) => map.get(id))
        .filter((r): r is AIRule => !!r);
      persistRules(state.rules);
    },
    resetRules: (state) => {
      state.rules = DEFAULT_RULES.map((r) => ({ ...r }));
      persistRules(state.rules);
    },
  },
});

export const { addRule, updateRule, removeRule, toggleRule, reorderRules, resetRules } =
  rulesSlice.actions;

export default rulesSlice.reducer;

/** Helper đọc rules đang bật (dùng cho prompt AI). */
export function getActiveAIRules(rules: AIRule[]): AIRule[] {
  return rules.filter((r) => r.enabled && r.content.trim().length > 0);
}

/** Đọc trực tiếp từ localStorage (dùng trong service AI, nơi không có access tới store). */
export function getActiveAIRulesFromStorage(): AIRule[] {
  return getActiveAIRules(readStoredRules());
}

/** Bọc nội dung rules thành đoạn text chèn vào prompt AI. */
export function formatAIRulesForPrompt(rules: AIRule[]): string {
  const active = rules.length > 0 ? rules : getActiveAIRulesFromStorage();
  if (active.length === 0) return '';
  const lines = active.map((r, i) => `  ${i + 1}. ${r.content.trim()}`);
  return [
    'CÁC QUY TẮC TUYỆT ĐỐI PHẢI TUÂN THEO KHI SỬA/HOÀN THIỆN CV:',
    ...lines,
  ].join('\n');
}
