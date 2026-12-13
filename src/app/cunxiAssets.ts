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
 *   app-screens/design/01CUNXI_*.png … 22CUNXI_*.png
 *                （CUNXI1.0 完整设计稿 22 张，见 cunxiAssets.design 语义槽位）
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
    showcase: string | null;
    /** 双屏 Banner 展板（src/assets/CUNXI_banner.png） */
    banner: string | null;
    /** App 页面整体展示（src/assets/cunxi_ App_iso.jpg） */
    appIso: string | null;
    /** 个人主页界面设计展板（src/assets/CUNXI_个人主页界面设计 .png） */
    profileHome: string | null;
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
  /** CUNXI1.0 完整设计稿（22 张，语义化槽位，均位于 app-screens/design/） */
  design: {
    welcome: string | null;
    createAccount: string | null;
    onboarding: string | null;
    uploadResume: string | null;
    resumeProgress: string | null;
    profileCreated: string | null;
    careerAssets: string | null;
    logoutConfirm: string | null;
    home: string | null;
    careerAnalysis: string | null;
    jobProgress: string | null;
    matchScore: string | null;
    bestMatch: string | null;
    profile: string | null;
    myResume1: string | null;
    myResume2: string | null;
    aiAdvisor: string | null;
    aiChat: string | null;
    growthHistory: string | null;
    pro: string | null;
    matchHistory: string | null;
    calendarCard: string | null;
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
    showcase: find("brand/cunxi-showcase-dual.webp", "brand/cunxi-showcase-dual.jpg", "brand/cunxi-showcase-dual.png"),
    banner: local("CUNXI_banner.png") || null,
    appIso: local("cunxi_ App_iso.jpg") || null,
    profileHome: local("CUNXI_个人主页界面设计 .png") || null,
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
  design: {
    welcome: find("app-screens/design/01CUNXI_welcome.png"),
    createAccount: find("app-screens/design/02CUNXI_create_account.png"),
    onboarding: find("app-screens/design/03CUNXI_onboarding.png"),
    uploadResume: find("app-screens/design/04CUNXI_upload_resume.png"),
    resumeProgress: find("app-screens/design/05CUNXI_resume_analysis_progress.png"),
    profileCreated: find("app-screens/design/06CUNXI_profile_created.png"),
    careerAssets: find("app-screens/design/07CUNXI_career_assets.png"),
    logoutConfirm: find("app-screens/design/08CUNXI_logout_confirm.png"),
    home: find("app-screens/design/09CUNXI_home.png"),
    careerAnalysis: find("app-screens/design/10CUNXI_career_analysis.png"),
    jobProgress: find("app-screens/design/11CUNXI_job_analysis_progress.png"),
    matchScore: find("app-screens/design/12CUNXI_result_match_score.png"),
    bestMatch: find("app-screens/design/13CUNXI_result_best_match.png"),
    profile: find("app-screens/design/14CUNXI_profile.png"),
    myResume1: find("app-screens/design/15CUNXI_my_resume_1.png"),
    myResume2: find("app-screens/design/16CUNXI_my_resume_2.png"),
    aiAdvisor: find("app-screens/design/17CUNXI_ai_career_advisor.png"),
    aiChat: find("app-screens/design/18CUNXI_ai_chat.png"),
    growthHistory: find("app-screens/design/19CUNXI_growth_history.png"),
    pro: find("app-screens/design/20CUNXI_careerly_pro.png"),
    matchHistory: find("app-screens/design/21CUNXI_match_history.png"),
    calendarCard: find("app-screens/design/22CUNXI_calendar_card.png"),
  },
};

/** 首页卡片封面：优先真实图，其次静态占位 SVG */
export const cunxiCover = cunxiAssets.brand.cover ?? cunxiAssets.brand.coverPlaceholder;
