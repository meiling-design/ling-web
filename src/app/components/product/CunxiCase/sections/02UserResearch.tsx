import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

/* ---------- 2.1 目标用户细分（假设） ---------- */

const segments = [
  {
    letter: "A",
    title: "初入职场者",
    stage: "0–2 年 · 建立认知",
    goal: "把零散经历整理成可持续积累的职业资产档案",
    pain: "经历有限，也缺乏系统认知，不清楚如何整理和表达已有经历",
    accent: "var(--cx-blue)",
  },
  {
    letter: "B",
    title: "转岗 / 转行者",
    stage: "2–5 年 · 转换方向",
    goal: "理解已有经验能否迁移到新的职业方向",
    pain: "不清楚现有能力与目标岗位要求之间的距离",
    accent: "var(--cx-lilac)",
  },
  {
    letter: "C",
    title: "主动求职者",
    stage: "目标明确 · 准备投递",
    goal: "同时比较多个职位，判断简历与岗位的适配程度，并追踪简历更新后的变化",
    pain: "岗位要求相似、细节差异难把握，缺少可解释的匹配依据",
    accent: "var(--cx-blush)",
  },
  {
    letter: "D",
    title: "长期职业成长者",
    stage: "不一定求职 · 持续记录",
    goal: "持续记录工作、项目与技能，看见能力随时间的变化",
    pain: "缺少长期可追溯的记录，一次性分析无法呈现成长",
    accent: "var(--cx-sage)",
  },
];

/* ---------- 2.2 核心用户画像（Proto-persona） ---------- */

const primary = {
  name: "林然",
  meta: ["26 岁", "3 年工作经验", "正在考虑职业转型"],
  background:
    "三年间接触过运营、内容与产品支持工作，积累了一些不同类型的项目经历，却很难说清哪些能力可以迁移到新的职业方向。",
  groups: [
    {
      label: "核心目标",
      items: [
        "认识已有经历所代表的能力",
        "判断不同目标岗位的适配程度",
        "找出自身与目标之间的差距",
        "明确下一步值得投入的方向",
      ],
    },
    {
      label: "核心困难",
      items: [
        "经历分散，难以建立完整的能力认知",
        "不同岗位之间缺少横向比较依据",
        "匹配结果缺少充分解释",
        "发现差距后，缺少进一步探索的入口",
      ],
    },
  ],
  responses: ["多岗位匹配与排序", "匹配原因分析", "能力 Gap 识别", "AI 成长对话", "职业资产沉淀"],
};

/* ---------- 2.3 典型任务与场景 ---------- */

const tasks = [
  {
    index: "场景 A",
    title: "认识自己",
    en: "Know Yourself",
    desc: "用户拥有多段工作经历、项目和技能，但缺乏统一整理和能力认知。",
    responses: ["职业资产管理"],
  },
  {
    index: "场景 B",
    title: "理解目标",
    en: "Understand Direction",
    desc: "用户面对多个目标岗位，需要比较岗位要求和自身能力，判断不同方向的适配差异。",
    responses: ["多岗位匹配", "匹配原因", "能力 Gap"],
  },
  {
    index: "场景 C",
    title: "持续积累",
    en: "Keep Growing",
    desc: "用户更新经历、调整简历，并希望回看过去的分析，理解不同阶段的变化。",
    responses: ["AI 对话", "职业资产更新", "历史分析"],
  },
];

/* ---------- 2.4 核心需求 ---------- */

const needStages = [
  {
    index: "01",
    title: "认识自己",
    en: "Know Yourself",
    questions: ["我有哪些能力？", "过去的经历能够证明什么？"],
  },
  {
    index: "02",
    title: "判断方向",
    en: "Find Direction",
    questions: ["哪些岗位值得探索？", "不同岗位有什么差异？"],
  },
  {
    index: "03",
    title: "理解差距",
    en: "Understand the Gap",
    questions: ["我距离目标岗位还缺少什么？", "哪些经历最值得补充？"],
  },
  {
    index: "04",
    title: "持续积累",
    en: "Keep Growing",
    questions: ["我的经历和能力发生了哪些变化？", "过去的分析能否被追溯？"],
  },
];

function PersonaAvatar() {
  const gradientId = "cunxi-avatar-primary";

  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="示意人物形象，非真实照片">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dce9fb" />
          <stop offset="100%" stopColor="#e5dcfa" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="30" fill={`url(#${gradientId})`} />
      <circle cx="60" cy="47" r="18" fill="none" stroke="#7d9fef" strokeWidth="2.2" />
      <path
        d="M25 99c4-17 17-26 35-26s31 9 35 26"
        fill="none"
        stroke="#7d9fef"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="87" cy="27" r="4" fill="#7d9fef" opacity="0.45" />
      <circle cx="32" cy="86" r="2.4" fill="#7d9fef" opacity="0.3" />
    </svg>
  );
}

export function UserUnderstanding() {
  return (
    <section id="user-research" className="cunxi-section">
      <div className="cunxi-shell">
        <SectionHeading
          index="02"
          label="用户认知与需求"
          enLabel="User Understanding"
          enSubtitle="Understanding Users & Their Needs"
          lede="职业选择并不总是从一份简历开始。有人还在寻找自己的方向，有人希望转换职业赛道，也有人已经明确目标，却仍然不清楚自己的经历是否真正匹配岗位要求。这些不同的职业阶段背后，存在一个共同问题：用户需要的不只是整理经历，而是理解经历所代表的能力，以及这些能力与未来目标之间的关系。"
        />

        <Reveal delay={0.12}>
          <div className="cunxi-tag-row" style={{ marginTop: 28 }}>
            <span className="cunxi-tag cunxi-tag--accent">目标用户假设 · Proto-persona</span>
            <span className="cunxi-tag">基于产品定位推演</span>
            <span className="cunxi-tag">尚未经过正式调研验证</span>
          </div>
        </Reveal>

        {/* 2.1 目标用户细分 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">2.1 目标用户细分</h3>
            <span>Target User Assumptions</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            以下四类用户按职业阶段、核心目标与主要困难划分，属于产品设计阶段的目标用户假设，
            尚不代表正式用户研究结论。它们的差异决定了产品需要同时支持「建立认知」「比较方向」
            「准备投递」与「长期记录」，而不是只有一条求职流程。
          </p>
        </Reveal>

        <div className="cunxi-segments">
          {segments.map((segment, index) => (
            <Reveal key={segment.letter} delay={0.04 * index}>
              <div className="cunxi-segment" style={{ borderTopColor: segment.accent }}>
                <span className="cunxi-segment-letter" style={{ color: segment.accent }}>
                  {segment.letter}
                </span>
                <h4 className="cunxi-segment-title">{segment.title}</h4>
                <p className="cunxi-segment-stage">{segment.stage}</p>
                <div className="cunxi-segment-field">
                  <span>核心目标</span>
                  <p>{segment.goal}</p>
                </div>
                <div className="cunxi-segment-field">
                  <span>主要困难</span>
                  <p>{segment.pain}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.06}>
          <p className="cunxi-small" style={{ marginTop: 18 }}>
            以上用户类型基于产品定位与目标使用情境划分，不是正式调研的样本统计，
            也不包含用户比例或规模数据。
          </p>
        </Reveal>

        {/* 2.2 核心用户画像 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">2.2 核心用户画像</h3>
            <span>Primary Persona</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            一位主要 Persona 代表正在寻找方向、需要解释与行动的转型用户。
            主动求职者的目标与困难已并入上述用户类型 C，不再单独保留第二张画像，
            避免重复表达相同的匹配、简历与 Gap 需求。
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <article className="cunxi-persona cunxi-persona--primary">
            <div className="cunxi-persona-portrait">
              <div className="cunxi-persona-avatar">
                <PersonaAvatar />
              </div>
              <strong>{primary.name}</strong>
              <span>PRIMARY PERSONA</span>
              <span className="cunxi-persona-flag">目标用户假设 / Proto-persona</span>
              <span className="cunxi-persona-flag cunxi-persona-flag--soft">示意形象，非真实受访者</span>
            </div>

            <div className="cunxi-persona-body">
              <div className="cunxi-persona-facts">
                {primary.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <p className="cunxi-body" style={{ marginTop: 16 }}>
                {primary.background}
              </p>

              <div className="cunxi-persona-grid">
                {primary.groups.map((group) => (
                  <div key={group.label} className="cunxi-persona-block">
                    <h4>{group.label}</h4>
                    <ul className="cunxi-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="cunxi-persona-block">
                  <h4>产品响应</h4>
                  <div className="cunxi-tag-row" style={{ marginTop: 10 }}>
                    {primary.responses.map((item) => (
                      <span key={item} className="cunxi-tag cunxi-tag--accent">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* 2.3 典型任务与场景 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">2.3 典型任务与场景</h3>
            <span>Key Tasks &amp; Scenarios</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            三类任务对应产品最核心的使用情境。这里不再按「用户阶段」拆分，而是描述用户需要完成的具体任务，
            以及产品给出的直接回应。
          </p>
        </Reveal>

        <div className="cunxi-grid cunxi-grid--3" style={{ marginTop: 28 }}>
          {tasks.map((task, index) => (
            <Reveal key={task.index} delay={0.05 * index}>
              <div className="cunxi-card" style={{ height: "100%" }}>
                <p className="cunxi-eyebrow">
                  {task.index} · {task.en}
                </p>
                <h3 className="cunxi-h3" style={{ marginTop: 16 }}>
                  {task.title}
                </h3>
                <p className="cunxi-body">{task.desc}</p>
                <div className="cunxi-tag-row" style={{ marginTop: 18 }}>
                  {task.responses.map((response) => (
                    <span key={response} className="cunxi-tag">
                      {response}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 2.4 核心需求 */}
        <Reveal>
          <div className="cunxi-subhead">
            <h3 className="cunxi-h3">2.4 核心需求</h3>
            <span>Core Needs</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <p className="cunxi-body" style={{ maxWidth: 760 }}>
            用户的问题沿着职业成长过程展开：先认识自己，再判断方向，然后理解差距，
            最后把结果积累下来。四个需求构成一个循环，而不是一次性的求职流程。
          </p>
        </Reveal>

        <div className="cunxi-needs">
          {needStages.map((stage, index) => (
            <Reveal key={stage.index} delay={0.04 * index}>
              <div className="cunxi-need-stage">
                <span className="cunxi-need-index">{stage.index}</span>
                <h4 className="cunxi-need-title">{stage.title}</h4>
                <p className="cunxi-need-en">{stage.en}</p>
                <ul className="cunxi-need-list">
                  {stage.questions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="cunxi-note cunxi-note--soft" style={{ marginTop: 36 }}>
            <span>
              本章的用户细分、画像与需求均来自产品定位推演，标记为待验证假设。
              没有虚构访谈人数、样本比例、问卷结果或满意度；后续若开展真实调研，
              应以实际数据替换或修正这些假设。
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="cunxi-body" style={{ maxWidth: 760, marginTop: 28 }}>
            从整理经历到理解能力，再到探索职业方向，用户真正需要的是一个能够连接过去、现在与未来的职业认知过程。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
