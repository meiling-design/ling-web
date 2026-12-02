import { Fragment } from "react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const layers = [
  { title: "Flutter App", desc: "移动端界面、交互与状态管理" },
  { title: "FastAPI", desc: "业务 API、任务进度、取消与恢复" },
  { title: "Business Services", desc: "简历解析、职业资产与分析任务" },
  { title: "LangGraph", desc: "AI 工作流与多阶段匹配" },
  { title: "SQLite", desc: "业务数据、分析结果与任务持久化" },
];

const workflowNodes = [
  "crawl",
  "normalize",
  "resume_embed",
  "routing",
  "match",
  "recrawl",
  "rank",
  "report",
];

const decisions = [
  {
    title: "为什么使用多阶段工作流，而不是一次性生成匹配报告",
    desc: "把分析拆成 crawl → normalize → match → rank → report 等节点后，每一步都可以单独检查、重试与降级；避免单次 LLM 长调用带来的超时风险和不可控输出，也让分析进度可以被前端真实呈现。",
  },
  {
    title: "为什么将向量召回与 LLM 深度重排结合",
    desc: "Embedding 召回负责快速初筛，低成本地缩小候选范围；LLM 重排负责理解语义细节，给出更接近人判的排序。两者分工，在成本、速度与质量之间取得平衡。",
  },
  {
    title: "如何让异步分析任务、流式对话与移动端交互配合",
    desc: "分析任务异步执行，支持进度查询、取消与恢复，移动端不阻塞等待；AI 对话采用 SSE 流式输出，回复逐字呈现，会话在服务端持久化，可恢复、续写与删除。",
  },
];

const stack = [
  { name: "Qwen3.5-Plus", role: "语言模型" },
  { name: "DashScope text-embedding-v3", role: "文本向量化" },
  { name: "LangGraph", role: "工作流编排" },
  { name: "FastAPI", role: "后端业务服务" },
  { name: "Flutter", role: "跨平台移动端开发" },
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
          index="06"
          label="AI 工作流与技术系统如何支撑产品"
          enLabel="AI & Technical Architecture"
          lede="为了让职业资产管理、多岗位匹配与 AI 对话形成完整的产品体验，寸隙采用 Flutter 客户端与 FastAPI 服务架构，并通过 LangGraph 组织 AI 分析流程。"
        />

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
            <h3 className="cunxi-h3">AI 分析工作流 / LangGraph Nodes</h3>
            <span>8 Nodes · Case Recorded</span>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="cunxi-card">
            <p className="cunxi-eyebrow">Workflow / 八节点</p>
            <div className="cunxi-node-list" style={{ marginTop: 14 }}>
              {workflowNodes.map((node) => (
                <code key={node}>{node}</code>
              ))}
            </div>
            <p className="cunxi-small" style={{ marginTop: 14 }}>
              节点名依据现有案例记录与后端代码整理。
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">三个技术决策 / Key Decisions</h3>
            <span>Design Rationale</span>
          </div>
        </Reveal>

        <div className="cunxi-grid cunxi-grid--3">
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

        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">AI 能力与技术选型 / Stack</h3>
            <span>Models & Services</span>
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

        <div className="cunxi-grid cunxi-grid--2" style={{ marginTop: 56 }}>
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
              模型、端点与工作流节点依据后端代码审计整理；未完成或实验性的部分
              统一标注为「规划中」，不写成已上线能力。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
