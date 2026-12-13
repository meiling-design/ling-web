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
  problem: string;
  strategy: string;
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
    problem: "个人经历分散在不同简历和工作记录中，难以形成统一的职业信息基础。",
    strategy: "将个人工作经历、项目经历、技能与简历信息组织为可持续管理的职业资产。",
    points: ["简历导入与管理", "工作经历管理", "项目经历管理", "技能信息管理", "职业信息补充"],
    value: "让过去的经历不再只是一次性用于投递的材料，而成为后续分析可以调用的信息基础。",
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
    problem: "用户可能同时考虑多个职业方向，单独分析某个岗位不足以帮助用户进行横向比较。",
    strategy: "支持多个目标岗位在同一轮分析中进行比较。",
    points: ["多份 JD 导入", "岗位信息解析", "多岗位匹配分析", "匹配分数展示", "跨岗位排序"],
    value: "帮助用户理解不同目标岗位与自身经历之间的适配差异。",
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
    problem: "一个匹配分数无法充分解释用户为什么适合某个岗位，也无法说明还存在哪些不足。",
    strategy: "将匹配结果进一步拆解为原因、优势与能力差距。",
    points: ["匹配原因", "优势识别", "Gap 分析", "改进建议", "结果详情"],
    value: "让用户从「是否匹配」进一步理解「为什么匹配」与「还有哪些不足」。",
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
    problem: "静态分析报告难以覆盖用户在职业探索过程中产生的所有问题。",
    strategy: "将 AI 对话与职业资产、岗位分析联系起来，支持用户进一步探索。",
    points: ["AI 流式对话", "职业问题追问", "分析结果延伸讨论", "对话历史管理"],
    value: "让分析结果成为持续交流的起点，而不是一次性阅读的终点。",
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
    problem: "职业经历不断变化，用户需要回顾过去的分析，理解不同阶段的探索过程。",
    strategy: "保留历史分析记录，并允许用户持续更新职业信息。",
    points: ["历史分析列表", "分析结果回看", "职业资产更新", "历史记录管理"],
    value: "为职业探索提供连续的记录基础。",
    notes: [
      {
        title: "能力边界按实际实现说明",
        body: "历史结果按版本保留、可回看；简历版本与历史分析的准确绑定、版本差异比较仍在规划中；排名变化事件当前不会自动生成。不把部分能力包装成已完成的成长追踪系统。",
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
          label="核心功能与体验"
          enLabel="Core Features & Experience"
          enSubtitle="From Design Problems to Real Interfaces"
          lede="从个人职业信息出发，寸隙将职业成长过程拆分为五个相互关联的能力模块。每个模块按「设计问题 → 设计策略 → 功能实现 → 体验价值」组织，通过界面说明产品策略如何被转化为具体体验。"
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
                    <div>
                      <p className="cunxi-eyebrow" style={{ marginBottom: 8 }}>
                        设计问题 / Design Problem
                      </p>
                      <p className="cunxi-body">{feature.problem}</p>
                    </div>
                  </Reveal>

                  <Reveal delay={0.06}>
                    <div>
                      <p className="cunxi-eyebrow" style={{ marginBottom: 8 }}>
                        设计策略 / Design Strategy
                      </p>
                      <p className="cunxi-body">{feature.strategy}</p>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08}>
                    <div>
                      <p className="cunxi-eyebrow" style={{ marginBottom: 14 }}>
                        功能实现 / Key Capabilities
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
                      <span>体验价值：{feature.value}</span>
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
