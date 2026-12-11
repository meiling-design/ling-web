import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const advantages = [
  {
    from: "单份简历",
    to: "持续积累的职业资产",
    desc: "简历是个人经历的一种表达方式，而职业资产承载的是更完整的工作、项目与技能信息。寸隙将这些信息组织起来，为后续岗位分析提供统一的信息基础。",
  },
  {
    from: "单岗位判断",
    to: "多方向横向比较",
    desc: "面对不同职业方向，用户可以将多个目标岗位放在同一轮分析中进行比较，通过匹配分数与跨岗位排名，了解不同岗位的匹配程度。",
  },
  {
    from: "匹配分数",
    to: "可理解的分析依据",
    desc: "匹配分数只是结果的一部分。寸隙进一步展示匹配原因、优势与 Gap，让用户能够理解分析结果，而不是单纯接受一个数字。",
  },
  {
    from: "静态报告",
    to: "持续 AI 探索",
    desc: "分析结果可以成为 AI 对话的上下文入口，用户可以围绕能力差距、经历表达和职业方向继续追问，进一步探索下一步的可能方向。",
  },
];

export function Advantages() {
  return (
    <section id="advantages" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="06"
          label="与单次简历匹配工具有什么不同"
          enLabel="Product Advantages"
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
            <span>资产可积累 · 方向可比较 · 结果可解释 · 问题可探索</span>
            <p>产品设计价值总结，不作为准确率或成长效果的量化承诺。</p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 24 }}>
            <span>
              寸隙不使用「行业领先」「精准匹配」「科学评估」等未经验证的宣传表达；
              所有优势描述均对应可在产品中实际体验的能力。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
