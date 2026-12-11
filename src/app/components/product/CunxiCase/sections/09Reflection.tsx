import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const roles = [
  { area: "产品策略", work: "产品定位、用户场景、功能规划" },
  { area: "产品设计", work: "信息架构、交互流程、UI 设计" },
  { area: "AI 产品", work: "模型接入、分析流程、AI 对话设计" },
  { area: "工程实现", work: "Flutter 客户端、FastAPI 后端协同开发" },
  { area: "品牌设计", work: "品牌视觉、IP 与产品视觉系统" },
];

const status = [
  "产品已开放外部用户使用",
  "Flutter 客户端与后端完成核心流程联调",
  "核心岗位分析流程可以实际演示",
  "AI 对话支持流式交互",
  "已获得少量外部体验反馈（非正式研究）",
];

const limits = [
  "分析结果与简历版本的追溯关系需要进一步完善",
  "更细的能力维度解释仍有扩展空间",
  "历史结果的版本对比体验尚在规划中",
  "用户验证样本有限，不能据此证明产品的普遍效果",
];

const nextSteps = [
  "提升分析结果的可解释性",
  "完善职业资产与历史分析的关联",
  "增加分析变化对比",
  "深化 AI 对话与具体职业任务的结合",
  "持续收集真实用户反馈",
];

export function Reflection() {
  return (
    <section id="reflection" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="09"
          label="从一个构想到一个可运行的产品"
          enLabel="Reflection & Roadmap"
          lede="寸隙从一个关于职业成长的产品构想开始，逐步发展为具备移动端界面、后端服务与 AI 工作流的实际产品。从产品定位、功能规划，到交互设计、AI 能力接入与工程实现，这个项目尝试验证一件事：一个围绕职业成长的 AI 产品，如何从想法走向真实使用。"
        />

        <Reveal>
          <div className="cunxi-subhead" style={{ marginTop: 44 }}>
            <h3 className="cunxi-h3">01 · 我的角色 / My Role</h3>
            <span>端到端负责</span>
          </div>
        </Reveal>

        <div className="cunxi-overview-visual">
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

        <div className="cunxi-grid cunxi-grid--3" style={{ marginTop: 64 }}>
          <Reveal delay={0.04}>
            <div className="cunxi-card" style={{ height: "100%" }}>
              <div className="cunxi-gap-col-head">
                <h3 className="cunxi-h3" style={{ margin: 0 }}>
                  项目状态
                </h3>
                <span className="cunxi-badge cunxi-badge--done">STATUS</span>
              </div>
              <ul className="cunxi-list" style={{ marginTop: 16 }}>
                {status.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="cunxi-card" style={{ height: "100%" }}>
              <div className="cunxi-gap-col-head">
                <h3 className="cunxi-h3" style={{ margin: 0 }}>
                  当前限制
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

          <Reveal delay={0.12}>
            <div className="cunxi-card" style={{ height: "100%" }}>
              <div className="cunxi-gap-col-head">
                <h3 className="cunxi-h3" style={{ margin: 0 }}>
                  下一阶段方向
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
