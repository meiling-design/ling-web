import { cunxiAssets } from "../../../../cunxiAssets";
import { AssetFrame } from "../components/AssetFrame";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

interface FeaturesProps {
  onOpenImage?: (src: string) => void;
}

interface FeatureNote {
  title: string;
  body: string;
}

interface Feature {
  index: string;
  title: string;
  en: string;
  screen: keyof typeof cunxiAssets.design;
  detailScreen: keyof typeof cunxiAssets.design;
  screenLabel: string;
  detailLabel: string;
  desc: string;
  points: string[];
  value: string;
  notes: FeatureNote[];
}

const features: Feature[] = [
  {
    index: "01",
    title: "职业资产管理",
    en: "Career Assets",
    screen: "careerAssets",
    detailScreen: "myResume1",
    screenLabel: "职业资产 / Career Assets",
    detailLabel: "我的简历 / My Resume",
    desc: "把分散的经历整理成个人职业资产。用户可以整理个人工作经历、项目经历、技能信息，并通过简历信息建立个人职业资料。",
    points: ["工作经历管理", "项目经历管理", "技能信息管理", "简历导入与管理", "职业信息的持续补充"],
    value: "减少重复整理，让个人经历成为后续分析可以使用的信息基础。",
    notes: [
      {
        title: "奖项：结构预留，尚未解析",
        body: "简历解析结果中的奖项字段目前恒为空，也没有编辑接口，因此标注为「结构预留 / 未解析」，不作为已实现的奖项管理能力宣传。",
      },
      {
        title: "只展示真实数据",
        body: "「本月新增资产」等统计当前恒为 0，不进入界面叙事；产品只展示可以被真实数据支撑的内容。",
      },
    ],
  },
  {
    index: "02",
    title: "多岗位匹配分析",
    en: "Multi-Job Matching",
    screen: "careerAnalysis",
    detailScreen: "jobProgress",
    screenLabel: "职业分析 / Career Analysis",
    detailLabel: "岗位分析进度 / Analysis Progress",
    desc: "不只分析一个岗位，也能比较不同职业方向。用户可以添加多个目标岗位 JD，使用同一份职业信息进行分析，获得不同岗位的匹配结果和排序。",
    points: ["多份 JD 导入", "岗位信息解析", "多岗位匹配分析", "0–100 匹配分数展示", "跨岗位排名"],
    value: "帮助用户横向理解不同目标岗位与自身经历之间的适配情况。",
    notes: [],
  },
  {
    index: "03",
    title: "能力匹配与差距分析",
    en: "Capability Gap Analysis",
    screen: "matchScore",
    detailScreen: "bestMatch",
    screenLabel: "分析结果 · 岗位匹配度 / Match Score",
    detailLabel: "分析结果 · 最匹配岗位 / Best Match",
    desc: "让匹配结果不止停留在一个数字。分析结果不仅呈现匹配分数，还会提供匹配原因、优势、能力差距与建议，让用户进一步理解结果背后的信息。",
    points: ["匹配原因", "优势识别", "Gap 分析", "改进建议", "分析结果详情"],
    value: "帮助用户从「是否匹配」进一步理解「为什么匹配」以及「还有哪些不足」。",
    notes: [
      {
        title: "细分评分不是每次都返回",
        body: "strengthScores / gapDetails 等更细的能力维度并非每次分析都会返回；没有细分数据时，产品显示明确的空态，而不是填充演示数值。",
      },
    ],
  },
  {
    index: "04",
    title: "AI 成长助手",
    en: "AI Career Companion",
    screen: "aiChat",
    detailScreen: "aiAdvisor",
    screenLabel: "AI 顾问对话 / AI Chat",
    detailLabel: "AI 职业顾问 / AI Advisor",
    desc: "让分析结果成为可以继续探索的问题。用户可以围绕自己的职业资产和岗位分析结果与 AI 进行持续对话，进一步追问能力差距、经历表达和职业方向等问题。",
    points: ["AI 流式对话（SSE）", "会话服务端持久化", "围绕职业问题持续追问", "分析结果的延伸讨论"],
    value: "让用户可以从结构化分析继续深入理解，而不只是阅读一份静态报告。",
    notes: [],
  },
  {
    index: "05",
    title: "历史分析与成长记录",
    en: "Analysis History & Records",
    screen: "growthHistory",
    detailScreen: "matchHistory",
    screenLabel: "成长记录 / Growth History",
    detailLabel: "岗位匹配变化记录 / Match History",
    desc: "保留每次探索的结果，为回看提供依据。用户可以查看过去的分析记录，继续管理职业信息，回顾不同阶段的分析结果。",
    points: ["历史分析列表", "分析结果回看", "职业资产更新"],
    value: "为职业信息的持续积累和历史回顾提供基础。",
    notes: [
      {
        title: "能力边界按实际实现说明",
        body: "分析结果与简历版本的准确绑定、版本间变化比较、排名变化事件，需要按照实际实现状态分别说明：历史结果按版本保留、可回看；版本对比界面仍在规划中；排名变化事件当前不会生成，不被包装为已完成的成长追踪系统。",
      },
    ],
  },
];

export function Features({ onOpenImage }: FeaturesProps) {
  return (
    <section id="features" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="05"
          label="五个相互关联的能力模块"
          enLabel="Core Features & Experience"
          lede="从个人职业信息出发，寸隙将职业成长过程拆分为五个相互关联的能力模块。每个模块承担不同的任务，但共同服务于一个目标：帮助用户更清晰地理解自己的职业能力与发展方向。"
        />

        {features.map((feature, index) => {
          const flip = index % 2 === 1;
          return (
            <div key={feature.index} style={index === 0 ? { marginTop: 56 } : { marginTop: 80 }}>
              <Reveal>
                <div className="cunxi-subhead" style={index === 0 ? { marginTop: 0 } : undefined}>
                  <h3 className="cunxi-h3">
                    功能 {feature.index} · {feature.title}
                  </h3>
                  <span>{feature.en}</span>
                </div>
              </Reveal>

              <div className={`cunxi-split${flip ? " cunxi-split--flip" : ""}`} style={{ marginTop: 40, gap: 56 }}>
                <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
                  <Reveal delay={0.04}>
                    <p className="cunxi-body">{feature.desc}</p>
                  </Reveal>

                  <Reveal delay={0.08}>
                    <div>
                      <p className="cunxi-eyebrow" style={{ marginBottom: 14 }}>
                        主要功能 / Key Capabilities
                      </p>
                      <ul className="cunxi-list">
                        {feature.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  <Reveal delay={0.12}>
                    <div className="cunxi-note">
                      <span>功能价值：{feature.value}</span>
                    </div>
                  </Reveal>

                  {feature.notes.map((note, noteIndex) => (
                    <Reveal key={note.title} delay={0.14 + noteIndex * 0.03}>
                      <div className="cunxi-note cunxi-note--soft">
                        <span>
                          <strong style={{ color: "inherit" }}>{note.title}：</strong>
                          {note.body}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>

                <div className="cunxi-feature-shots">
                  <Reveal delay={0.06}>
                    <AssetFrame
                      variant="phone"
                      src={cunxiAssets.design[feature.screen]}
                      label={feature.screenLabel}
                      hint="9 : 19 · 界面展示"
                      onOpen={onOpenImage}
                    />
                    <div className="cunxi-phone-caption">
                      <strong>{feature.screenLabel.split(" / ")[0]}</strong>
                      <span>界面展示 / UI DESIGN</span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <AssetFrame
                      variant="phone"
                      src={cunxiAssets.design[feature.detailScreen]}
                      label={feature.detailLabel}
                      hint="9 : 19 · 界面展示"
                      onOpen={onOpenImage}
                    />
                    <div className="cunxi-phone-caption">
                      <strong>{feature.detailLabel.split(" / ")[0]}</strong>
                      <span>界面展示 / UI DESIGN</span>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
