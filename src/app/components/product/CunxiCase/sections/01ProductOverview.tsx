import { cunxiAssets } from "../../../../cunxiAssets";
import { AssetFrame } from "../components/AssetFrame";
import { Reveal } from "../components/Reveal";

/** 四个一级页面（取自产品真实信息架构，见 03 章 Navigation） */
const mainPages: {
  tab: string;
  title: string;
  desc: string;
  screen: keyof typeof cunxiAssets.design;
  state: string;
}[] = [
  {
    tab: "Tab 01",
    title: "职业旅程",
    desc: "职业资产、当前目标与成长记录的总览",
    screen: "home",
    state: "首页 · 界面展示",
  },
  {
    tab: "Tab 02",
    title: "分析",
    desc: "查看匹配分、多岗位排名、能力 Gap 与成长建议",
    screen: "bestMatch",
    state: "分析结果 · 界面展示",
  },
  {
    tab: "Tab 03",
    title: "AI",
    desc: "围绕分析与职业资产持续追问，把结论推进为行动",
    screen: "aiChat",
    state: "AI 顾问对话 · 界面展示",
  },
  {
    tab: "Tab 04",
    title: "我的",
    desc: "工作经历、项目、技能、简历版本与历史分析",
    screen: "profile",
    state: "个人中心 · 界面展示",
  },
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
            <h2 className="cunxi-h3">四个一级页面 / App Screens</h2>
            <span className="cunxi-small">Tab 01—04 · 横向排布</span>
          </div>
          <div className="cunxi-screen-row">
            {mainPages.map((page, index) => (
              <Reveal key={page.tab} delay={0.05 * index}>
                <div className="cunxi-screen-item">
                  <div className="cunxi-screen-item-head">
                    <span className="cunxi-screen-tab">{page.tab}</span>
                    <strong>{page.title}</strong>
                  </div>
                  <AssetFrame
                    variant="phone"
                    src={cunxiAssets.design[page.screen]}
                    label={`${page.title} / ${page.tab}`}
                    hint="9 : 19 · 界面展示"
                    onOpen={onOpenImage}
                  />
                  <p className="cunxi-screen-desc">{page.desc}</p>
                  <span className="cunxi-screen-state">{page.state}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="cunxi-screen-note cunxi-small">
            四个标题对应产品的一级 Tab 结构，画面为 CUNXI 1.0 界面设计稿（UI Design），
            用于说明各模块的信息组织与界面关系。
          </p>
        </div>
      </div>
    </section>
  );
}
