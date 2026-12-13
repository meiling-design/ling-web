import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const steps = [
  {
    en: "SEE",
    title: "看见",
    desc: "认识职业资产 · 职业资产管理",
  },
  {
    en: "UNDERSTAND",
    title: "理解",
    desc: "理解目标与能力差距 · 多岗位匹配分析",
  },
  {
    en: "ACT",
    title: "行动",
    desc: "进一步探索与追问 · AI 对话",
  },
  {
    en: "GROW",
    title: "成长",
    desc: "更新资料与回顾变化 · 历史记录",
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

const userFlow = [
  "整理职业资产",
  "导入多个目标岗位",
  "执行多岗位分析",
  "查看匹配结果",
  "AI 进一步探索",
  "回顾历史记录",
];

export function Framework() {
  return (
    <section id="framework" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="04"
          label="产品架构"
          enLabel="Product Framework"
          enSubtitle="Product Logic, Capabilities, IA & User Flow"
          lede="基于用户需求与产品策略，寸隙将职业成长过程组织为四个相互连接的阶段：看见、理解、行动与成长。职业资产是整个体验的信息基础，多岗位分析帮助用户理解目标，AI 对话提供进一步探索的入口，历史记录则承接持续积累。"
        />

        <Reveal delay={0.08}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 24 }}>
            <span>
              本章按四个层级说明产品：产品逻辑、业务架构、信息架构与用户流程。
              它们回答的问题不同，不应混为一谈。
            </span>
          </div>
        </Reveal>

        {/* 4.1 产品核心逻辑 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">4.1 产品核心逻辑</h3>
            <span>SEE → UNDERSTAND → ACT → GROW</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            四个阶段描述产品如何创造价值：先帮助用户看见自己的职业资产，再理解目标岗位与能力差距，
            然后通过对话探索行动，最后把新的经历与分析结果积累下来。
          </p>
        </Reveal>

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

        <Reveal delay={0.14}>
          <p className="cunxi-small" style={{ marginTop: 12 }}>
            这四个阶段是产品体验模型，不代表用户必须按固定顺序完成所有步骤。
          </p>
        </Reveal>

        {/* 4.2 业务架构 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">4.2 五大业务能力</h3>
            <span>Business Capabilities</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            业务架构回答产品由哪些核心能力组成。五项能力分别承担信息基础、目标比较、结果解释、
            延伸探索与过程留存的职责。
          </p>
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

        {/* 4.3 信息架构 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">4.3 产品信息架构</h3>
            <span>Information Architecture</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            信息架构回答用户通过哪些页面使用产品。寸隙以四个一级 Tab 组织信息，
            每个 Tab 对应一组明确的用户任务。
          </p>
        </Reveal>

        <div className="cunxi-overview-visual" style={{ marginTop: 24 }}>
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

        {/* 4.4 用户流程 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">4.4 核心业务流程</h3>
            <span>Key User Flow</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            一次完整的多岗位分析，从整理职业资产开始，到回顾历史记录结束。
            这个流程描述用户如何完成一次分析，而不是产品能力的全部关系。
          </p>
        </Reveal>

        <div
          className="cunxi-taskflow"
          style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px 0" }}
        >
          {userFlow.map((step, index) => (
            <Reveal key={step} delay={0.03 * index}>
              <div className="cunxi-task-step">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 28 }}>
            <span>
              历史记录回看与职业资产更新不是必须依次完成的操作。实际使用中存在分支与回环，
              不应把这个流程理解成严格的单向流程。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
