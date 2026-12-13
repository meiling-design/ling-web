import { cunxiAssets } from "../../../../cunxiAssets";
import { AssetFrame } from "../components/AssetFrame";
import { NebulaCard } from "../components/NebulaCard";
import { NebulaInteractive } from "../components/NebulaInteractive";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { ShowcaseBoard } from "../components/ShowcaseBoard";

const palette = [
  { name: "Ink", hex: "#252936", color: "#252936" },
  { name: "Paper", hex: "#F5F3EF", color: "#F5F3EF" },
  { name: "Blue", hex: "#7D9FEF", color: "#7D9FEF" },
  { name: "Lilac", hex: "#B59AD9", color: "#B59AD9" },
  { name: "Blush", hex: "#E9BFCB", color: "#E9BFCB" },
  { name: "Sage", hex: "#A8C6B4", color: "#A8C6B4" },
  { name: "Stone", hex: "#D7D1C8", color: "#D7D1C8" },
];

const typeScale = [
  { label: "Display", sample: "寸隙", note: "56–88px / 紧字距" },
  { label: "Heading", sample: "看见职业能力", note: "32–45px / 600" },
  { label: "Body", sample: "把经历沉淀为可复用的资产", note: "15–16px / 1.85" },
  { label: "Caption", sample: "ASSET · 2026", note: "11–12px / 0.24em" },
];

const uiPrinciples = [
  "信息层级：分析结果先给结论，再展开依据",
  "卡片：白色悬浮卡承载信息组，与品牌渐变背景分离",
  "导航：四个一级 Tab 保持固定，模块内使用章节式滚动",
  "状态：空态、进行中与完成都有明确反馈，不使用演示数值填充",
];

const ipTraits = [
  { title: "角色设定", desc: "「星云」是陪伴用户职业探索的产品 IP：一朵戴着 ∞ 发带的白云，头顶有一颗小星星，随身带着记录成长的小本子。" },
  { title: "情绪与性格", desc: "安静、友善、不催促。它不评判用户的能力差距，只负责提醒「下一步可以看哪里」。" },
  { title: "关键动作", desc: "呼吸悬浮、随机眨眼、四态切换（待机 / 思考 / 回答 / 完成）与庆祝弹跳，均已在 App 内实现。" },
  { title: "事件触发式交互", desc: "在分析完成、资产更新等事件点出现，用轻量动效反馈进度，而不是常驻打断用户。" },
  { title: "庆祝动效", desc: "分析完成与资产更新时切换庆祝形象并弹跳，彩带与星光反馈在 App 内已实现。" },
];

export function BrandVisual({ onOpenImage }: { onOpenImage?: (src: string) => void }) {
  return (
    <section id="brand-visual" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="08"
          label="品牌与视觉系统"
          enLabel="Brand & Visual System"
          enSubtitle="Brand Identity, Product Interface & IP"
          lede="职业成长是一件需要长期面对自己的事情。寸隙希望以柔和、克制且有秩序的视觉语言，降低传统求职工具的紧张感，同时通过清晰的信息层级与适度的情绪反馈，让复杂的信息分析也能够被轻松理解。"
        />

        <ShowcaseBoard
          index="01"
          enLabel="Brand Identity / 品牌识别"
          title="品牌识别"
          intro="品牌识别围绕「寸隙」所表达的间隙、留白与可能性展开：低饱和的字标、有秩序的色板与克制的字体层级，共同建立产品的辨识度。下方四组资产以白色卡片悬浮呈现，与珊瑚红衬底形成明确对比，便于逐项查看。"
          wordmark="IDENTITY"
        >
          <div className="cunxi-showcase-col">
            <Reveal>
              <div className="cunxi-showcase-card">
                <p className="cunxi-eyebrow">Logo / 字标</p>
                <div style={{ marginTop: 16 }}>
                  <AssetFrame
                    src={cunxiAssets.brand.logo}
                    label="寸隙 Logo / 字标"
                    hint="SVG · 单色字标"
                    ratio="3 / 1"
                  />
                </div>
                <p className="cunxi-small" style={{ marginTop: 12 }}>
                  独立 Logo 矢量文件待补充；当前以品牌主视觉中的中文字标作为识别基准，
                  不展示已经淘汰的候选方案。
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="cunxi-showcase-card">
                <p className="cunxi-eyebrow">Graphic Language / 图形语言</p>
                <div className="cunxi-gap-visual" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <p className="cunxi-small" style={{ marginTop: 14 }}>
                  「间隙轨迹」：两条边界之间透出的光缝。用于 Hero 背景、章节分隔与状态强调，
                  不构成独立的 Logo 或图形标识。
                </p>
              </div>
            </Reveal>
          </div>

          <div className="cunxi-showcase-col cunxi-showcase-col--offset">
            <Reveal delay={0.04}>
              <div className="cunxi-showcase-card">
                <p className="cunxi-eyebrow">Brand Palette / 品牌色</p>
                <div className="cunxi-palette" style={{ marginTop: 16 }}>
                  {palette.map((color) => (
                    <div key={color.name} className="cunxi-swatch">
                      <div className="cunxi-swatch-color" style={{ background: color.color }} />
                      <div className="cunxi-swatch-meta">
                        <strong>{color.name}</strong>
                        <code>{color.hex}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="cunxi-showcase-card">
                <p className="cunxi-eyebrow">Typography / 字体层级</p>
                <div style={{ marginTop: 10 }}>
                  {typeScale.map((row) => (
                    <div key={row.label} className="cunxi-type-row">
                      <span>{row.label}</span>
                      <div>
                        <div style={{ fontSize: row.label === "Display" ? "1.9rem" : undefined }}>
                          {row.sample}
                        </div>
                        <p className="cunxi-small" style={{ marginTop: 2 }}>
                          {row.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="cunxi-small" style={{ marginTop: 12 }}>
                  Inter + Noto Sans SC，沿用全站字体，不引入新的授权字体。
                </p>
              </div>
            </Reveal>
          </div>
        </ShowcaseBoard>

        <ShowcaseBoard
          index="02"
          enLabel="App UI System / Product Interface"
          title="产品界面"
          intro="产品界面采用柔和品牌感与中性信息结构相结合的方式。品牌层负责建立情绪与识别，界面层优先保证信息清晰、操作明确与复杂分析结果的可读性。下方把界面总览与界面 token 放在悬浮白卡上，便于与品牌色板对照查看。"
          wordmark="INTERFACE"
        >
          <div className="cunxi-showcase-col">
            <Reveal delay={0.02}>
              <div className="cunxi-showcase-card">
                <p className="cunxi-eyebrow">Personal Account / 个人主页</p>
                <div style={{ marginTop: 16, display: "grid", gap: 18 }}>
                  <AssetFrame
                    src={cunxiAssets.brand.profileHome}
                    alt="寸隙 App 个人主页界面设计 —— 手机实机展示与界面拆解"
                    label="个人主页界面设计 / Personal Account"
                    hint="2896 × 2168 · 个人主页"
                    ratio="2896 / 2168"
                    onOpen={onOpenImage}
                  />
                  <AssetFrame
                    src={cunxiAssets.brand.showcase}
                    alt="寸隙 App 双屏展示 —— 注册页与首页，星云 IP 环绕"
                    label="双屏展示 / Dual Screen Showcase"
                    hint="1564 × 1006 · 注册页 + 首页"
                    ratio="1564 / 1006"
                    onOpen={onOpenImage}
                  />
                </div>
                <p className="cunxi-small" style={{ marginTop: 12, textAlign: "center" }}>
                  个人主页界面与双屏展示 —— 点击可放大查看
                </p>
              </div>
            </Reveal>
          </div>

          <div className="cunxi-showcase-col cunxi-showcase-col--offset">
            <Reveal delay={0.04}>
              <div className="cunxi-showcase-card">
                <p className="cunxi-eyebrow">UI Tokens / 界面 token</p>
                <p className="cunxi-body" style={{ marginTop: 14 }}>
                  App 界面采用「柔和品牌感 + 中性信息结构」：背景使用柔和渐变与玻璃质感，
                  信息层保持中性灰阶与清晰层级。以下 token 属于产品界面系统，不与品牌色板混为一套。
                </p>

                <div className="cunxi-grid cunxi-grid--2" style={{ marginTop: 22 }}>
                  <div>
                    <p className="cunxi-small">Primary / 主色</p>
                    <div style={{ display: "flex", gap: 10, marginTop: 9 }}>
                      <div style={{ flex: 1, height: 64, borderRadius: 12, background: "#4F7EF5" }} />
                      <div style={{ flex: 1, height: 64, borderRadius: 12, background: "#A77BE6" }} />
                    </div>
                    <p className="cunxi-small" style={{ marginTop: 8 }}>
                      #4F7EF5 / #A77BE6
                    </p>
                  </div>

                  <div>
                    <p className="cunxi-small">Background Gradient / 背景渐变</p>
                    <div className="cunxi-token-gradient" style={{ marginTop: 9 }} />
                    <p className="cunxi-small" style={{ marginTop: 8 }}>
                      #DCE9FB → #E5DCFA → #FBE9F1
                    </p>
                  </div>
                </div>

                <p className="cunxi-small" style={{ marginTop: 16 }}>
                  中文 UI 使用 Noto Sans SC；该层 token 只用于 App 界面，不反向定义品牌色。
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="cunxi-showcase-card">
                <p className="cunxi-eyebrow">UI Principles / 界面原则</p>
                <ul className="cunxi-list" style={{ marginTop: 14 }}>
                  {uiPrinciples.map((principle) => (
                    <li key={principle}>{principle}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </ShowcaseBoard>

        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">03 · 产品 IP：星云 / Xing Yun</h3>
            <span>Companion IP · 状态动效已接入 App</span>
          </div>
        </Reveal>

        <Reveal delay={0.03}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            星云是寸隙产品中的陪伴型 IP，以友善、安静、不催促的形象参与用户的职业探索过程。
            通过待机、思考、回应和完成等状态，以及事件触发式动效，让 IP 成为产品反馈机制的一部分，
            而不是单纯的装饰元素。
          </p>
        </Reveal>

        <div className="cunxi-split" style={{ marginTop: 32, gap: 56 }}>
          <Reveal>
            <AssetFrame
              src={cunxiAssets.ip.poster}
              alt="星云 IP 主视觉海报"
              label="星云 IP / Xing Yun 主视觉"
              hint="866 × 1080 · 竖版海报"
              ratio="866 / 1080"
              onOpen={onOpenImage}
            />
            <div className="cunxi-phone-caption">
              <strong>星云 Xing Yun</strong>
              <span>IP 主视觉 / Key Visual</span>
            </div>
          </Reveal>

          <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
            {ipTraits.map((trait, index) => (
              <Reveal key={trait.title} delay={0.04 * index}>
                <div className="cunxi-overview-row">
                  <span>0{index + 1}</span>
                  <div>
                    <strong>{trait.title}</strong>
                    <p>{trait.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.02}>
          <div style={{ marginTop: 36 }}>
            <NebulaInteractive
              states={{
                idle: { src: cunxiAssets.ip.aiIdle, blinkSrc: cunxiAssets.ip.aiIdleBlink },
                thinking: { src: cunxiAssets.ip.aiThinking, blinkSrc: cunxiAssets.ip.aiThinkingBlink },
                responding: { src: cunxiAssets.ip.aiResponding, blinkSrc: cunxiAssets.ip.aiRespondingBlink },
                completed: { src: cunxiAssets.ip.aiCompleted, blinkSrc: cunxiAssets.ip.aiCompletedBlink },
              }}
              celebrateSrc={cunxiAssets.ip.homeCelebration}
              label="星云 Xing Yun"
            />
          </div>
        </Reveal>

        <div className="cunxi-ip-gallery" style={{ marginTop: 28 }}>
          <Reveal>
            <NebulaCard
              src={cunxiAssets.ip.homeWelcome}
              blinkSrc={cunxiAssets.ip.homeWelcomeBlink}
              label="首页欢迎"
              caption="Home Welcome · 呼吸 + 眨眼"
              breatheDelay={0}
            />
          </Reveal>
          <Reveal delay={0.05}>
            <NebulaCard
              src={cunxiAssets.ip.aiOffice}
              blinkSrc={cunxiAssets.ip.aiOfficeBlink}
              label="AI 快捷引导"
              caption="Office · 办公形象 + 眨眼"
              breatheDelay={0.8}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <NebulaCard
              src={cunxiAssets.ip.homeCelebration}
              label="成长庆祝"
              caption="Celebration · 庆祝形象"
              breatheDelay={1.6}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
