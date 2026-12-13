import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const roles = [
  { area: "产品策略", work: "产品定位、用户场景、产品规划" },
  { area: "产品设计", work: "信息架构、业务流程、交互与 UI" },
  { area: "AI 产品", work: "AI 工作流设计、模型接入、对话体验" },
  { area: "工程实现", work: "Flutter 客户端、FastAPI 后端协同开发" },
  { area: "品牌设计", work: "品牌视觉、Logo、IP 与视觉系统" },
  { area: "产品验证", work: "测试、问题定位、体验迭代" },
];

const milestones = [
  { label: "产品形态", value: "已开放外部用户使用的移动端 App" },
  { label: "产品能力", value: "职业资产、多岗位分析、能力 Gap 与 AI 对话核心流程" },
  { label: "技术实现", value: "Flutter + FastAPI + LangGraph" },
  { label: "产品验证", value: "已获得少量外部用户体验与反馈（非正式研究）" },
  { label: "后续迭代", value: "分析追溯、版本对比与解释能力" },
];

const limits = [
  "分析结果与简历版本的追溯关系仍需完善",
  "更细的能力维度解释仍有扩展空间",
  "历史结果的版本对比体验尚未完成",
  "用户验证样本有限，尚不能证明产品的普遍效果",
];

const nextSteps = [
  "完善职业资产与历史分析的关联",
  "提升分析结果的可解释性",
  "增加简历版本和分析变化的对比能力",
  "深化 AI 对话与具体职业任务的结合",
  "持续收集真实用户反馈",
];

export function Reflection() {
  return (
    <section id="reflection" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="09"
          label="项目验证与复盘"
          enLabel="Validation & Reflection"
          enSubtitle="From Concept to a Working Product"
          lede="寸隙从产品构想逐步发展为具备移动端界面、后端服务与 AI 工作流的实际产品。在这一过程中，产品设计不仅涉及定位、需求和交互，也包括 AI 能力接入、前后端协同、工程实现与持续测试。"
        />

        {/* 9.1 我的角色 */}
        <Reveal>
          <div className="cunxi-subhead" style={{ marginTop: 44 }}>
            <h3 className="cunxi-h3">9.1 我的角色 / My Role</h3>
            <span>端到端负责</span>
          </div>
        </Reveal>

        <Reveal delay={0.03}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            产品定位、场景与架构、交互与 UI、品牌与 IP 设计由我主导；AI 工作流接入与客户端、
            后端开发由我推进，部分实现与测试借助 AI 辅助完成。外部协作或工具生成的内容不单独计为个人成果。
          </p>
        </Reveal>

        <div className="cunxi-overview-visual" style={{ marginTop: 24 }}>
          {roles.map((role, index) => (
            <Reveal key={role.area} delay={0.03 * index}>
              <div className="cunxi-overview-row">
                <span>0{index + 1}</span>
                <div>
                  <strong>{role.area}</strong>
                  <p>{role.work}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 9.2 项目成果 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">9.2 项目成果 / Product Milestones</h3>
            <span>Status &amp; Evidence</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            以下成果只陈述可验证的产品进度，不使用用户数量、留存率或匹配准确率等未经统计的数据。
          </p>
        </Reveal>

        <div className="cunxi-overview-visual" style={{ marginTop: 24 }}>
          {milestones.map((milestone, index) => (
            <Reveal key={milestone.label} delay={0.03 * index}>
              <div className="cunxi-overview-row">
                <span>{milestone.label}</span>
                <div>
                  <strong>{milestone.value}</strong>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 9.3 当前限制 / 9.4 下一阶段 */}
        <div className="cunxi-grid cunxi-grid--2" style={{ marginTop: 56 }}>
          <Reveal delay={0.04}>
            <div className="cunxi-card" style={{ height: "100%" }}>
              <div className="cunxi-gap-col-head">
                <h3 className="cunxi-h3" style={{ margin: 0 }}>
                  9.3 当前限制
                </h3>
                <span className="cunxi-badge cunxi-badge--planned">LIMITS</span>
              </div>
              <ul className="cunxi-list" style={{ marginTop: 16 }}>
                {limits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="cunxi-card" style={{ height: "100%" }}>
              <div className="cunxi-gap-col-head">
                <h3 className="cunxi-h3" style={{ margin: 0 }}>
                  9.4 下一阶段
                </h3>
                <span className="cunxi-badge">NEXT</span>
              </div>
              <ul className="cunxi-list" style={{ marginTop: 16 }}>
                {nextSteps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 32 }}>
            <span>
              寸隙仍然是一个进行中的产品。这个案例选择把已实现、规划中与尚未验证的部分
              分开呈现，因为对职业成长产品来说，可信比完整更重要。
            </span>
          </div>
        </Reveal>

        <div className="cunxi-divider" />

        <Reveal>
          <blockquote className="cunxi-quote">
            职业成长不是一次匹配，
            <br />
            而是持续<span>看见</span>、<span>理解</span>与<span>行动</span>。
          </blockquote>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="cunxi-body" style={{ maxWidth: 720, marginTop: 28 }}>
            寸隙希望记录这些变化，让每一次探索，都成为下一次出发的起点。
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div style={{ marginTop: 56 }}>
            <p className="cunxi-eyebrow">寸隙 CUNXI</p>
            <p className="cunxi-h2" style={{ marginTop: 12, fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)" }}>
              于寸隙间，见无限可能。
            </p>
            <p className="cunxi-h2-en">A Little Space. Infinite Possibilities.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
