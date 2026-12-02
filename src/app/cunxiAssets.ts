/**
 * 寸隙 CUNXI 资产入口
 *
 * 约定目录：src/app/assets/cunxi/
 *   brand/cunxi-logo.svg
 *   brand/cunxi-brand-hero.webp
 *   brand/cunxi-brand-system.webp
 *   brand/cunxi-cover.webp
 *   app-screens/home.webp | analysis.webp | matching-detail.webp
 *                gap-analysis.webp | ai-chat.webp | career-assets.webp
 *                analysis-history.webp
 *   ip/nebula-poster.webp（星云 IP 主宣传海报）
 *   ip/nebula-ai-{idle,thinking,responding,completed,office}.svg（App 实际调用状态图 + 同名 -blink 眨眼版）
 *   ip/nebula-home-welcome.svg（首页欢迎 + -blink 眨眼版）
 *   ip/nebula-home-celebration.svg（首页成长庆祝）
 *
 * 以上素材均来自 Flutter 客户端 assets/images/nebula/ 的最新版本（纯静态 SVG，
 * 动效由网页端参考客户端动效参数重新实现）。
 *
 * 用 import.meta.glob 自动接管：用户把文件放进对应目录即可生效，
 * 不需要改任何章节代码。缺图时保持 null，由 AssetFrame 渲染明确占位。
 */
import { local } from "./imageAssetsLocal";

const modules = import.meta.glob<{ default: string }>(
  "./assets/cunxi/**/*.{svg,png,jpg,jpeg,webp}",
  { eager: true, query: "?url", import: "default" },
);

const files = modules as unknown as Record<string, string>;

function find(...names: string[]): string | null {
  for (const name of names) {
    const url = files[`./assets/cunxi/${name}`];
    if (url) return url;
  }
  return null;
}

/** 用户已提供的品牌主视觉（位于 src/assets/） */
const providedBrandHero = local("01cunxi_brand_hero.jpg") || null;

export interface CunxiAssets {
  brand: {
    logo: string | null;
    hero: string | null;
    system: string | null;
    cover: string | null;
    coverPlaceholder: string | null;
  };
  ip: {
    poster: string | null;
    aiIdle: string | null;
    aiIdleBlink: string | null;
    aiThinking: string | null;
    aiThinkingBlink: string | null;
    aiResponding: string | null;
    aiRespondingBlink: string | null;
    aiCompleted: string | null;
    aiCompletedBlink: string | null;
    aiOffice: string | null;
    aiOfficeBlink: string | null;
    homeWelcome: string | null;
    homeWelcomeBlink: string | null;
    homeCelebration: string | null;
  };
  screens: {
    home: string | null;
    analysis: string | null;
    match: string | null;
    gap: string | null;
    ai: string | null;
    assets: string | null;
    history: string | null;
  };
}

export const cunxiAssets: CunxiAssets = {
  brand: {
    logo: find("brand/cunxi-logo.svg", "brand/cunxi-logo.png", "brand/cunxi-logo.webp"),
    hero:
      find("brand/cunxi-brand-hero.webp", "brand/cunxi-brand-hero.jpg", "brand/cunxi-brand-hero.png") ??
      providedBrandHero,
    system: find("brand/cunxi-brand-system.webp", "brand/cunxi-brand-system.jpg", "brand/cunxi-brand-system.png"),
    cover: find("brand/cunxi-cover.webp", "brand/cunxi-cover.jpg", "brand/cunxi-cover.png"),
    coverPlaceholder: find("brand/cunxi-cover-placeholder.svg"),
  },
  ip: {
    poster: find("ip/nebula-poster.webp", "ip/nebula-poster.png", "ip/nebula-poster.jpg"),
    aiIdle: find("ip/nebula-ai-idle.svg", "ip/nebula-ai-idle.png"),
    aiIdleBlink: find("ip/nebula-ai-idle-blink.svg"),
    aiThinking: find("ip/nebula-ai-thinking.svg", "ip/nebula-ai-thinking.png"),
    aiThinkingBlink: find("ip/nebula-ai-thinking-blink.svg"),
    aiResponding: find("ip/nebula-ai-responding.svg", "ip/nebula-ai-responding.png"),
    aiRespondingBlink: find("ip/nebula-ai-responding-blink.svg"),
    aiCompleted: find("ip/nebula-ai-completed.svg", "ip/nebula-ai-completed.png"),
    aiCompletedBlink: find("ip/nebula-ai-completed-blink.svg"),
    aiOffice: find("ip/nebula-ai-office.svg", "ip/nebula-ai-office.png"),
    aiOfficeBlink: find("ip/nebula-ai-office-blink.svg"),
    homeWelcome: find("ip/nebula-home-welcome.svg", "ip/nebula-home-welcome.png"),
    homeWelcomeBlink: find("ip/nebula-home-welcome-blink.svg"),
    homeCelebration: find("ip/nebula-home-celebration.svg", "ip/nebula-home-celebration.png"),
  },
  screens: {
    home: find("app-screens/home.webp", "app-screens/home.png", "app-screens/home.jpg"),
    analysis: find("app-screens/analysis.webp", "app-screens/analysis.png", "app-screens/analysis.jpg"),
    match: find("app-screens/matching-detail.webp", "app-screens/matching-detail.png", "app-screens/matching-detail.jpg"),
    gap: find("app-screens/gap-analysis.webp", "app-screens/gap-analysis.png", "app-screens/gap-analysis.jpg"),
    ai: find("app-screens/ai-chat.webp", "app-screens/ai-chat.png", "app-screens/ai-chat.jpg"),
    assets: find("app-screens/career-assets.webp", "app-screens/career-assets.png", "app-screens/career-assets.jpg"),
    history: find("app-screens/analysis-history.webp", "app-screens/analysis-history.png", "app-screens/analysis-history.jpg"),
  },
};

/** 首页卡片封面：优先真实图，其次静态占位 SVG */
export const cunxiCover = cunxiAssets.brand.cover ?? cunxiAssets.brand.coverPlaceholder;
