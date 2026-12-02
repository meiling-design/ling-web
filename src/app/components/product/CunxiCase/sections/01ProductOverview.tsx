import { cunxiAssets } from "../../../../cunxiAssets";
import { AssetFrame } from "../components/AssetFrame";
import { PhoneCarousel } from "../components/PhoneCarousel";
import { Reveal } from "../components/Reveal";

const phoneEntries = [
  { key: "home" as const, caption: "职业旅程", subcaption: "Career Journey · 真实截图" },
  { key: "analysis" as const, caption: "岗位分析", subcaption: "Analysis · 待替换" },
  { key: "ai" as const, caption: "AI 对话", subcaption: "AI Chat · 待替换" },
];

const values = ["看见自己", "理解目标", "认识差距", "持续探索"];

const infoRows = [
  { label: "产品名称", value: "寸隙 CUNXI" },
  { label: "产品类型", value: "AI 职业成长产品" },
  { label: "产品形态", value: "移动端 App" },
  { label: "核心用户", value: "职业探索者、转岗者、求职准备者" },
  { label: "核心能力", value: "职业资产、多岗位分析、能力差距分析、AI 对话" },
  { label: "技术形态", value: "Flutter + FastAPI + LangGraph" },
  { label: "产品阶段", value: "已开放外部用户体验" },
];

export function ProductOverview({ onOpenImage }: { onOpenImage?: (src: string) => void }) {
  return (
    <section id="product-overview" className="cunxi-hero">
      <div className="cunxi-shell">
        <div className="cunxi-hero-head">
          <div>
            <Reveal>
              <span className="cunxi-eyebrow">Product Introduction · 2026</span>
            </Reveal>
            <Reveal delay={0.04}>
              <h1 className="cunxi-hero-title">
                寸隙 CUNXI
                <span>AI CAREER GROWTH</span>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="cunxi-hero-tagline">
            <p>于寸隙间，见无限可能。</p>
            <span>A Little Space. Infinite Possibilities.</span>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="cunxi-hero-visual">
            {cunxiAssets.brand.hero ? (
              <img
                src={cunxiAssets.brand.hero}
                alt="寸隙 CUNXI 品牌主视觉 —— Infinite in Between"
                loading="eager"
                decoding="async"
                draggable={false}
              />
            ) : (
              <AssetFrame
                label="品牌主视觉 / Brand Hero"
                hint="2048 × 1152 · 16:9"
                ratio="16 / 9"
              />
            )}
          </div>
          <div className="cunxi-hero-caption">
            <p className="cunxi-small">品牌主视觉 / Brand Hero —— 于寸隙间，见无限可能</p>
            <div className="cunxi-tag-row">
              <span className="cunxi-tag">Product Design</span>
              <span className="cunxi-tag">AI Product</span>
              <span className="cunxi-tag">Flutter</span>
            </div>
          </div>
        </Reveal>

        <div className="cunxi-split" style={{ marginTop: 72 }}>
          <div>
            <Reveal delay={0.06}>
              <p className="cunxi-eyebrow">产品介绍 / What is CUNXI</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="cunxi-lede">
                寸隙是一款以个人职业资产为基础的 AI 职业成长产品。它将分散的工作经历、
                项目经验与技能信息组织为个人职业资产，通过多岗位匹配与能力差距分析，
                帮助用户理解自身经历与目标岗位之间的关系，并借助 AI 对话进一步探索职业发展的可能方向。
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="cunxi-body">
                寸隙不替用户决定职业方向，而是帮助用户更清晰地认识自己、理解选择，
                并持续记录职业成长。
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="cunxi-tag-row" style={{ marginTop: 24 }}>
                {values.map((value) => (
                  <span key={value} className="cunxi-tag cunxi-tag--accent">
                    {value}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="cunxi-overview-visual">
            <Reveal delay={0.06}>
              <p className="cunxi-eyebrow">产品基本信息 / Product Facts</p>
            </Reveal>
            {infoRows.map((row, index) => (
              <Reveal key={row.label} delay={0.04 * index}>
                <div className="cunxi-overview-row">
                  <span>{row.label}</span>
                  <div>
                    <strong>{row.value}</strong>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="cunxi-hero-phones">
          <div className="cunxi-hero-phones-head">
            <h2 className="cunxi-h3">产品界面 / App Screens</h2>
            <span className="cunxi-small">可滑动 / Swipe to Browse</span>
          </div>
          <Reveal delay={0.06}>
            <PhoneCarousel
              items={phoneEntries.map((entry) => ({
                key: entry.key,
                src: cunxiAssets.screens[entry.key],
                label: entry.caption,
                caption: entry.caption,
                subcaption: entry.subcaption,
              }))}
              onOpen={onOpenImage}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
