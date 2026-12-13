import { Fragment } from "react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const layers = [
  { title: "Flutter", desc: "移动端交互与状态管理" },
  { title: "FastAPI", desc: "业务接口与分析任务管理" },
  { title: "Business Services", desc: "简历解析、职业资产与业务逻辑" },
  { title: "LangGraph", desc: "AI 分析工作流编排" },
  { title: "SQLite", desc: "业务数据与分析记录持久化" },
];

const workflowNodes = [
  { index: "01", label: "岗位信息获取", name: "crawl" },
  { index: "02", label: "信息规范化", name: "normalize" },
  { index: "03", label: "简历向量化", name: "resume_embed" },
  { index: "04", label: "分析路径选择", name: "routing" },
  { index: "05", label: "岗位匹配", name: "match" },
  { index: "06", label: "补充岗位信息", name: "recrawl" },
  { index: "07", label: "结果排序", name: "rank" },
  { index: "08", label: "报告生成", name: "report" },
];

const decisions = [
  {
    title: "为什么采用多阶段 AI 工作流",
    desc: "多岗位分析不是一次简单的文本生成，需要经过信息获取、规范化、向量召回、匹配、排序与报告生成等阶段。拆成独立节点后，每一步都可以单独检查、重试与降级，也让分析进度可以被前端真实呈现。",
  },
  {
    title: "为什么采用向量召回与 LLM 重排",
    desc: "Embedding 召回负责快速初筛，低成本地缩小候选范围；LLM 重排进一步理解语义与岗位要求，形成更有解释力的匹配结果。两者分工，在成本、速度与质量之间取得平衡。",
  },
  {
    title: "异步任务与流式交互如何支撑移动端体验",
    desc: "分析任务异步执行，支持进度查询、取消与恢复，移动端不阻塞等待；AI 对话采用 SSE 流式输出，回复逐字呈现，会话在服务端持久化，可恢复、续写与删除。",
  },
];

const stack = [
  { name: "Qwen3.5-Plus", role: "语言模型" },
  { name: "DashScope text-embedding-v3", role: "文本向量化" },
  { name: "LangGraph", role: "工作流编排" },
  { name: "FastAPI", role: "后端业务服务" },
  { name: "Flutter", role: "跨平台开发" },
];

const techUx = [
  { tech: "简历解析", ux: "建立职业资产" },
  { tech: "JD 解析", ux: "理解目标岗位" },
  { tech: "Embedding 召回", ux: "候选信息初筛" },
  { tech: "LLM 匹配与重排", ux: "岗位匹配分析" },
  { tech: "报告生成", ux: "Gap 与原因解释" },
  { tech: "SSE 对话", ux: "持续职业探索" },
];

const implemented = [
  "8 节点 LangGraph：crawl → normalize → resume_embed → routing → match → recrawl → rank → report",
  "Embedding 快速召回 + LLM 深度重排的两阶段匹配",
  "AI 对话 SSE 流式输出，会话服务端持久化，可恢复、续写、删除",
  "分析任务支持进度、取消与恢复",
];

const planned = [
  "分析结果的版本对比界面",
  "更细的能力维度解释与可视化",
  "更多岗位来源与简历导入方式",
];

export function AiArchitecture() {
  return (
    <section id="ai-architecture" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="07"
          label="AI 与技术实现"
          enLabel="AI & Engineering"
          enSubtitle="How AI Capabilities Become Product Experience"
          lede="寸隙的 AI 能力并不局限于对话生成，而是深入到职业信息解析、岗位理解、匹配分析与结果解释等环节。为了支持多岗位分析与持续交互，产品将 AI 分析流程拆分为多个可管理的任务节点，并通过移动端与后端服务协同完成。"
        />

        {/* 7.1 系统架构 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">7.1 系统架构</h3>
            <span>System Architecture</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            系统从 Flutter 客户端延伸到 FastAPI 服务、业务能力与 LangGraph 工作流，
            每一层都对应明确的产品职责，而不是单纯的技术选型。
          </p>
        </Reveal>

        <div className="cunxi-arch">
          {layers.map((layer, index) => (
            <Fragment key={layer.title}>
              <Reveal delay={0.03 * index}>
                <div className="cunxi-arch-node">
                  <strong>{layer.title}</strong>
                  <span>{layer.desc}</span>
                </div>
              </Reveal>
              {index < layers.length - 1 && (
                <span className="cunxi-arch-arrow" aria-hidden="true">
                  ↓
                </span>
              )}
            </Fragment>
          ))}
        </div>

        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">AI 能力与技术选型 / Stack</h3>
            <span>Models &amp; Services</span>
          </div>
        </Reveal>

        <div className="cunxi-overview-visual">
          {stack.map((item, index) => (
            <Reveal key={item.name} delay={0.03 * index}>
              <div className="cunxi-overview-row">
                <span>{item.role}</span>
                <div>
                  <strong>{item.name}</strong>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 7.2 AI 分析工作流 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">7.2 AI 分析工作流</h3>
            <span>Multi-stage AI Workflow</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            一次多岗位分析由八个节点组成。节点名称沿用当前案例代码中的工作流定义，
            依次完成岗位信息获取、规范化、简历向量化、路径选择、匹配、补充信息、排序与报告生成。
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="cunxi-card" style={{ marginTop: 24 }}>
            <p className="cunxi-eyebrow">Workflow / 八节点</p>
            <div className="cunxi-node-list" style={{ marginTop: 14 }}>
              {workflowNodes.map((node) => (
                <code key={node.name}>
                  {node.index} · {node.label} / {node.name}
                </code>
              ))}
            </div>
            <p className="cunxi-small" style={{ marginTop: 14 }}>
              节点名依据现有案例记录与后端代码整理。
            </p>
          </div>
        </Reveal>

        {/* 7.3 关键技术决策 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">7.3 关键技术决策</h3>
            <span>Design Rationale</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            以下三个决策不是技术清单，而是解释为什么这样组织 AI 能力，才能支撑产品中的分析进度、
            匹配解释与持续对话。
          </p>
        </Reveal>

        <div className="cunxi-grid cunxi-grid--3" style={{ marginTop: 24 }}>
          {decisions.map((decision, index) => (
            <Reveal key={decision.title} delay={0.05 * index}>
              <div className="cunxi-card" style={{ height: "100%" }}>
                <p className="cunxi-eyebrow">Decision 0{index + 1}</p>
                <h4 className="cunxi-h4" style={{ marginTop: 14, fontSize: "0.92rem", lineHeight: 1.5 }}>
                  {decision.title}
                </h4>
                <p className="cunxi-body">{decision.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 7.4 技术与产品能力映射 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">7.4 AI 能力与用户体验映射</h3>
            <span>Technology → Experience</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            技术能力只有在转化为用户可感知的体验时才有产品意义。下表把分析链路中的每项能力
            对应到用户在 App 中实际获得的价值。
          </p>
        </Reveal>

        <div className="cunxi-overview-visual" style={{ marginTop: 24 }}>
          {techUx.map((item, index) => (
            <Reveal key={item.tech} delay={0.03 * index}>
              <div className="cunxi-overview-row">
                <span>{item.tech}</span>
                <div>
                  <strong>{item.ux}</strong>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 7.5 实现边界 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">7.5 实现边界</h3>
            <span>Implemented &amp; Planned</span>
          </div>
        </Reveal>

        <div className="cunxi-grid cunxi-grid--2" style={{ marginTop: 24 }}>
          <Reveal delay={0.04}>
            <div className="cunxi-card">
              <div className="cunxi-gap-col-head">
                <h3 className="cunxi-h3" style={{ margin: 0 }}>
                  已实现
                </h3>
                <span className="cunxi-badge cunxi-badge--done">IMPLEMENTED</span>
              </div>
              <ul className="cunxi-list" style={{ marginTop: 16 }}>
                {implemented.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="cunxi-card">
              <div className="cunxi-gap-col-head">
                <h3 className="cunxi-h3" style={{ margin: 0 }}>
                  规划中
                </h3>
                <span className="cunxi-badge cunxi-badge--planned">PLANNED</span>
              </div>
              <ul className="cunxi-list" style={{ marginTop: 16 }}>
                {planned.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 28 }}>
            <span>
              模型、端点与工作流节点依据后端代码审计整理；未完成或实验性的部分统一标注为「规划中」，
              不写成已上线能力。发布前需要再次核对模型版本与当前后端实现，避免技术说明与实际部署不一致。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
