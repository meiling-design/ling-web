import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

/* ---------- 3.1 核心问题识别 ---------- */

const problems = [
  {
    index: "问题 01",
    title: "职业信息分散",
    desc: "用户拥有多段工作经历、项目与技能，却缺乏统一整理，难以形成完整的职业信息基础。",
    opportunity: "建立职业资产",
  },
  {
    index: "问题 02",
    title: "职业能力难以理解",
    desc: "用户不知道经历能证明什么，一个匹配分数也无法解释为什么匹配、还存在哪些不足。",
    opportunity: "能力关联分析与匹配原因",
  },
  {
    index: "问题 03",
    title: "目标选择缺少比较",
    desc: "用户可能同时考虑多个方向，单个岗位的结果难以支持横向判断。",
    opportunity: "多岗位分析与排序",
  },
  {
    index: "问题 04",
    title: "分析结果难以延续",
    desc: "用户看见差距之后，缺少继续追问、补充信息与回顾过去分析的入口。",
    opportunity: "AI 对话与持续记录",
  },
];

/* ---------- 3.2 产品设计策略 ---------- */

const strategies = [
  {
    index: "Strategy 01",
    title: "建立职业资产基础",
    desc: "将简历、工作经历、项目经历与技能组织为统一的职业信息基础，让用户可以持续补充和管理。",
    capability: "职业资产管理",
  },
  {
    index: "Strategy 02",
    title: "建立多目标比较机制",
    desc: "支持多个目标岗位同时分析，通过匹配结果、排序与原因解释，帮助用户理解不同职业方向的差异。",
    capability: "多岗位匹配分析",
  },
  {
    index: "Strategy 03",
    title: "让分析结果可理解",
    desc: "不只提供匹配分数，还展示匹配依据、优势与能力差距，帮助用户理解分析结论。",
    capability: "匹配原因与能力 Gap",
  },
  {
    index: "Strategy 04",
    title: "连接分析与持续探索",
    desc: "通过 AI 对话与历史记录，让用户能够继续追问、补充职业信息，并回顾过去的探索过程。",
    capability: "AI 成长助手与历史记录",
  },
];

export function ProblemStrategy() {
  return (
    <section id="problem-strategy" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="03"
          label="问题定义与产品策略"
          enLabel="Problem & Strategy"
          enSubtitle="From User Problems to Product Decisions"
          lede="当我们将用户的职业成长需求进一步拆解，会发现问题并不只存在于简历本身。真正的断层发生在经历与能力、能力与岗位、分析与行动之间。寸隙希望通过一套连续的产品机制，将这些原本分散的环节重新连接。"
        />

        {/* 3.1 核心问题识别 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">3.1 核心问题识别</h3>
            <span>Core Problems</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            从用户需求出发，可以归纳出四个需要产品回应的问题。每个问题都对应一个明确的产品机会，
            而不是先有功能、再寻找使用理由。
          </p>
        </Reveal>

        <div className="cunxi-insights">
          {problems.map((problem, index) => (
            <Reveal key={problem.index} delay={0.03 * index}>
              <div className="cunxi-insight">
                <span className="cunxi-insight-index">{problem.index}</span>
                <div>
                  <h4 className="cunxi-insight-title">{problem.title}</h4>
                  <p className="cunxi-small">{problem.desc}</p>
                </div>
                <div className="cunxi-insight-response">
                  <span>产品机会</span>
                  <strong>{problem.opportunity}</strong>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3.2 产品设计策略 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">3.2 产品设计策略</h3>
            <span>Product Strategies</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            针对四个核心问题，寸隙选择用四条相互衔接的策略回应，而不是把独立的 AI 工具拼在一起。
          </p>
        </Reveal>

        <div className="cunxi-grid cunxi-grid--2" style={{ marginTop: 28 }}>
          {strategies.map((strategy, index) => (
            <Reveal key={strategy.title} delay={0.04 * index}>
              <div className="cunxi-card" style={{ height: "100%" }}>
                <p className="cunxi-eyebrow">{strategy.index}</p>
                <h3 className="cunxi-h3" style={{ marginTop: 14 }}>
                  {strategy.title}
                </h3>
                <p className="cunxi-body">{strategy.desc}</p>
                <div className="cunxi-tag-row" style={{ marginTop: 18 }}>
                  <span className="cunxi-tag cunxi-tag--accent">{strategy.capability}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3.3 策略 → 能力 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">3.3 从策略到产品能力</h3>
            <span>Strategy → Capability</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            这四条策略直接对应产品中的五项业务能力，也是下一章产品架构的设计依据。
          </p>
        </Reveal>

        <div className="cunxi-overview-visual" style={{ marginTop: 24 }}>
          {strategies.map((strategy, index) => (
            <Reveal key={strategy.title} delay={0.03 * index}>
              <div className="cunxi-overview-row">
                <span>策略 0{index + 1}</span>
                <div>
                  <strong>{strategy.title}</strong>
                  <p>对应能力：{strategy.capability}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 36 }}>
            <span>
              寸隙不是将几个 AI 工具简单组合，而是围绕职业认知建立一套从信息整理、目标比较到持续探索的产品机制。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
