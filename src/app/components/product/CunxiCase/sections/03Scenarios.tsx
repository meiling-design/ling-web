import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const scenarios = [
  {
    index: "01",
    title: "职业探索",
    en: "Career Exploration",
    desc: "当工作、项目与技能分散在不同地方，用户可以将它们整理为统一的职业资产，逐步建立对自身经历的认识。",
    features: ["职业资产管理", "简历整理"],
  },
  {
    index: "02",
    title: "转岗与求职准备",
    en: "Career Transition",
    desc: "当用户有了新的职业方向，可以导入多个目标岗位，比较不同岗位的要求，了解已有经历与岗位需求之间的匹配情况。",
    features: ["多岗位分析", "匹配详情", "能力 Gap"],
  },
  {
    index: "03",
    title: "周期性复盘",
    en: "Periodic Review",
    desc: "保留每次分析结果，用时间维度看见能力与匹配的变化。",
    features: ["历史分析", "职业资产"],
  },
  {
    index: "04",
    title: "长期职业成长",
    en: "Career Development",
    desc: "职业经历会随着时间不断丰富。用户可以继续补充经历、更新职业资产，并通过历史记录回看过去的分析。",
    features: ["职业资产", "历史分析", "AI 对话"],
  },
];

export function Scenarios() {
  return (
    <section id="scenarios" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="03"
          label="每个人在不同职业阶段，面对的问题也不同"
          enLabel="Application Scenarios"
          lede="有人正在寻找自己的方向，有人准备迈向新的岗位，也有人希望持续记录自己的职业积累。寸隙围绕这些不同阶段的需求，提供从职业信息整理到能力分析的支持。"
        />

        <div className="cunxi-grid cunxi-grid--4" style={{ marginTop: 44 }}>
          {scenarios.map((scenario, index) => (
            <Reveal key={scenario.index} delay={0.05 * index}>
              <div className="cunxi-card" style={{ height: "100%" }}>
                <p className="cunxi-eyebrow">
                  {scenario.index} · {scenario.en}
                </p>
                <h3 className="cunxi-h3" style={{ marginTop: 16 }}>
                  {scenario.title}
                </h3>
                <p className="cunxi-body">{scenario.desc}</p>
                <div className="cunxi-tag-row" style={{ marginTop: 18 }}>
                  {scenario.features.map((feature) => (
                    <span key={feature} className="cunxi-tag">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 32 }}>
            <span>
              场景说明：这四类场景是产品的设计目标和使用情境，来自产品定位阶段的问题推演，
              不代表四类用户都已经过正式研究验证。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
