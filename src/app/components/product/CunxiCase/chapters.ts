export interface CunxiChapter {
  id: string;
  index: string;
  label: string;
  enLabel: string;
}

/** 寸隙案例的唯一章节清单 —— 导航与页面 section 共用（V3 · 9 章结构） */
export const CUNXI_CHAPTERS: CunxiChapter[] = [
  { id: "product-overview", index: "01", label: "产品概要", enLabel: "Product Overview" },
  { id: "user-research", index: "02", label: "用户认知与需求", enLabel: "User Understanding" },
  { id: "problem-strategy", index: "03", label: "问题定义与产品策略", enLabel: "Problem & Strategy" },
  { id: "framework", index: "04", label: "产品架构", enLabel: "Product Framework" },
  { id: "features", index: "05", label: "核心功能与体验", enLabel: "Core Features & Experience" },
  { id: "advantages", index: "06", label: "产品优势", enLabel: "Product Advantages" },
  { id: "ai-architecture", index: "07", label: "AI 与技术实现", enLabel: "AI & Engineering" },
  { id: "brand-visual", index: "08", label: "品牌与视觉系统", enLabel: "Brand & Visual System" },
  { id: "reflection", index: "09", label: "项目验证与复盘", enLabel: "Validation & Reflection" },
];
