import type { ReactNode } from "react";

interface ShowcaseBoardProps {
  /** 压在色块上的大号编号，例如 01 */
  index: string;
  /** 编号旁的小字英文标签 */
  enLabel: string;
  /** 中文标题，直接排在色块上 */
  title: string;
  /** 色块上的介绍文字 */
  intro: string;
  /** 底部超大水印字，纯装饰 */
  wordmark: string;
  children: ReactNode;
}

/**
 * 站酷式作品展板：珊瑚红（对比色）衬底 + 蓝紫互补色光晕 +
 * 白色 UI 卡片悬浮跳出 + 编号/标题/介绍文字直接压在色块上。
 * 只负责骨架与背景，卡片内容由调用方提供，便于复用现有资产组件。
 */
export function ShowcaseBoard({
  index,
  enLabel,
  title,
  intro,
  wordmark,
  children,
}: ShowcaseBoardProps) {
  return (
    <div className="cunxi-showcase">
      <div className="cunxi-showcase-glow" aria-hidden="true" />

      <div className="cunxi-showcase-head">
        <span className="cunxi-showcase-index" aria-hidden="true">
          {index}
        </span>
        <div className="cunxi-showcase-headcopy">
          <p className="cunxi-showcase-en">{enLabel}</p>
          <h3 className="cunxi-showcase-title">{title}</h3>
          <p className="cunxi-showcase-intro">{intro}</p>
        </div>
      </div>

      <div className="cunxi-showcase-stage">{children}</div>

      <span className="cunxi-showcase-wordmark" aria-hidden="true">
        {wordmark}
      </span>
    </div>
  );
}
