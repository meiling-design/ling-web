export interface CunxiChapter {
  id: string;
  index: string;
  label: string;
  enLabel: string;
}

/** 寸隙案例的唯一章节清单 —— 导航与页面 section 共用（V2 · 8 章结构） */
export const CUNXI_CHAPTERS: CunxiChapter[] = [
  { id: "product-overview", index: "01", label: "产品概要", enLabel: "Product Overview" },
  { id: "scenarios", index: "02", label: "应用场景", enLabel: "Application Scenarios" },
  { id: "framework", index: "03", label: "产品框架", enLabel: "Product Framework" },
  { id: "features", index: "04", label: "核心功能", enLabel: "Core Features & Experience" },
  { id: "advantages", index: "05", label: "产品优势", enLabel: "Product Advantages" },
  { id: "ai-architecture", index: "06", label: "AI 与技术架构", enLabel: "AI & Technical Architecture" },
  { id: "brand-visual", index: "07", label: "品牌与视觉", enLabel: "Brand & Visual System" },
  { id: "reflection", index: "08", label: "项目复盘", enLabel: "Reflection & Roadmap" },
];
