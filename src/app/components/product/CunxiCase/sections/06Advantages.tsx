import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const advantages = [
  {
    from: "单份简历",
    to: "持续积累的职业资产",
    desc: "简历是个人经历的一种表达形式，但职业能力并不只存在于简历之中。寸隙将工作经历、项目经验与技能信息组织为个人职业资产，为多次岗位分析提供持续使用的信息基础。",
  },
  {
    from: "单岗位判断",
    to: "多方向横向比较",
    desc: "职业选择往往不止一个目标。寸隙支持多个目标岗位在同一轮分析中进行比较，让用户能够从不同岗位要求出发，理解自身经历的适配情况。",
  },
  {
    from: "静态匹配",
    to: "持续探索",
    desc: "匹配结果不应该只是一个分数。寸隙通过匹配原因、能力 Gap 与 AI 对话，让用户可以进一步理解分析结果，并结合职业信息更新与历史记录继续探索。",
  },
];

export function Advantages() {
  return (
    <section id="advantages" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="06"
          label="产品优势"
          enLabel="Product Advantages"
          enSubtitle="Why the Product Structure Matters"
          lede="传统的简历工具通常围绕一次简历编辑或一次岗位匹配展开。寸隙尝试将这些分散的过程连接起来：从个人职业信息出发，延伸到多岗位比较、能力解释和 AI 对话，让职业探索不再只是一次性的操作。"
        />

        <div className="cunxi-shifts" style={{ marginTop: 44 }}>
          {advantages.map((advantage, index) => (
            <Reveal key={advantage.to} delay={0.04 * index}>
              <div className="cunxi-shift">
                <span className="cunxi-shift-from">{advantage.from}</span>
                <span className="cunxi-shift-arrow" aria-hidden="true">
                  →
                </span>
                <div className="cunxi-shift-to">
                  <strong>{advantage.to}</strong>
                  <p>{advantage.desc}</p>
                </div>
                <span className="cunxi-shift-ref">0{index + 1}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="cunxi-value-strip">
            <span>资产可积累 · 方向可比较 · 结果可理解 · 探索可延续</span>
            <p>产品设计价值总结，不作为准确率或成长效果的量化承诺。</p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 24 }}>
            <span>
              本章以产品机制的差异为核心，不使用「精准匹配」「提升求职成功率」等未经验证的效果承诺；
              所有优势描述均对应可在产品中实际体验的能力。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
