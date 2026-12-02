import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const steps = [
  {
    en: "SEE",
    title: "看见",
    desc: "把工作经历、项目与技能整理成可阅读的职业资产，先看清自己拥有什么。",
  },
  {
    en: "UNDERSTAND",
    title: "理解",
    desc: "围绕目标岗位做能力匹配，解释匹配原因、优势与 Gap，而不是只给一个分数。",
  },
  {
    en: "ACT",
    title: "行动",
    desc: "通过 AI 对话继续追问差距，把结论拆成可以执行的下一步。",
  },
  {
    en: "GROW",
    title: "成长",
    desc: "保留多次分析结果，让能力变化被记录，形成可持续回看的成长轨迹。",
  },
];

const capabilities = [
  { title: "职业资产管理", desc: "信息基础 · 组织和管理个人职业信息" },
  { title: "多岗位分析", desc: "对多个目标岗位进行匹配与排序" },
  { title: "能力差距分析", desc: "展示匹配原因、优势、Gap 与建议" },
  { title: "AI 成长助手", desc: "围绕职业资产与分析结果进行对话" },
  { title: "历史分析记录", desc: "保存分析记录，支持历史回看" },
];

const pages = [
  { label: "Tab 01", title: "职业旅程", desc: "职业资产、当前目标与成长记录的总览。" },
  { label: "Tab 02", title: "分析", desc: "一次提交多个目标岗位，获得匹配分与跨岗位排名。" },
  { label: "Tab 03", title: "AI", desc: "围绕分析与资产进行流式对话，把结论推进为行动。" },
  { label: "Tab 04", title: "我的", desc: "工作经历、项目、技能、简历版本与历史分析。" },
];

const infoFlow = [
  "整理职业资产",
  "导入多个目标岗位",
  "多岗位匹配分析",
  "查看匹配详情",
  "AI 对话探索",
  "历史记录回看",
];

export function Framework() {
  return (
    <section id="framework" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="03"
          label="五大业务能力，组成一个职业成长体验"
          enLabel="Product Framework"
          lede="寸隙围绕个人职业信息的整理、分析与持续探索建立产品能力。以职业资产作为信息基础，以岗位分析作为认知工具，以 AI 对话作为延伸入口，再通过历史记录保留每一次探索的过程。"
        />

        <div className="cunxi-flow">
          {steps.map((step, index) => (
            <Reveal key={step.en} delay={0.05 * index}>
              <div className="cunxi-flow-node">
                <em>{step.en}</em>
                <strong>{step.title}</strong>
                <p>{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="cunxi-loop">
            <span>↻</span>
            GROW 回到 SEE · 循环而非一次性流程
          </div>
        </Reveal>

        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">五大核心能力 / Capabilities</h3>
            <span>Career Cognition · Capability · Exploration</span>
          </div>
        </Reveal>

        <div className="cunxi-map">
          <Reveal className="cunxi-map-center">
            <strong>职业成长体验 / Career Growth</strong>
            <span>职业认知 · 能力理解 · 持续探索</span>
          </Reveal>
          <div className="cunxi-map-rail" aria-hidden="true" />
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={0.04 * index}>
              <div className="cunxi-map-node">
                <strong>{capability.title}</strong>
                <span>{capability.desc}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 28 }}>
            <span>
              这张框架图描述的是业务能力之间的关系，不是 App 的四个一级 Tab，也不是技术架构图。
            </span>
          </div>
        </Reveal>

        <div className="cunxi-split" style={{ marginTop: 64 }}>
          <div className="cunxi-overview-visual">
            <Reveal delay={0.04}>
              <p className="cunxi-eyebrow">产品信息流 / Information Flow</p>
            </Reveal>
            <div className="cunxi-taskflow" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px 0" }}>
              {infoFlow.map((step, index) => (
                <Reveal key={step} delay={0.03 * index}>
                  <div className="cunxi-task-step">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="cunxi-overview-visual">
            <Reveal delay={0.04}>
              <p className="cunxi-eyebrow">四个一级页面 / Navigation</p>
            </Reveal>
            {pages.map((page, index) => (
              <Reveal key={page.label} delay={0.04 * index}>
                <div className="cunxi-overview-row">
                  <span>{page.label}</span>
                  <div>
                    <strong>{page.title}</strong>
                    <p>{page.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
