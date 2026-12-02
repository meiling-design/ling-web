import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useNebulaBlink } from "./nebulaBlink";

export type NebulaStateKey = "idle" | "thinking" | "responding" | "completed";

export interface NebulaStateAsset {
  src: string | null;
  /** 同状态闭眼图（viewBox 与 src 一致，叠层眨眼用） */
  blinkSrc?: string | null;
}

interface NebulaInteractiveProps {
  states: Record<NebulaStateKey, NebulaStateAsset>;
  /** 庆祝形象（客户端首页成长庆祝素材 home-celebration） */
  celebrateSrc: string | null;
  label?: string;
}

const STATE_BUTTONS: { key: NebulaStateKey; label: string; en: string }[] = [
  { key: "idle", label: "待机", en: "Idle" },
  { key: "thinking", label: "思考", en: "Thinking" },
  { key: "responding", label: "回答", en: "Responding" },
  { key: "completed", label: "完成", en: "Completed" },
];

type ActiveState = NebulaStateKey | "celebrate";

/**
 * 星云 IP 交互演示。
 * 素材为客户端 App 真实调用的最新状态图（纯静态 SVG），
 * 动效在网页端按客户端动效参数复刻：
 * - 呼吸悬浮：3.6s 循环，-4px 上浮 + 1.012 呼吸缩放
 * - 眨眼：3–5s 随机，190ms 闭眼图叠层淡入淡出
 * - 状态切换：四态形象图直接切换
 * - 庆祝：2.2s 弹跳（参考首页庆祝动画），结束后回待机
 * reduced-motion 下仅保留静态形象与点击切换。
 */
export function NebulaInteractive({ states, celebrateSrc, label = "星云 Xing Yun" }: NebulaInteractiveProps) {
  const reduce = useReducedMotion();
  const [state, setState] = useState<ActiveState>("idle");
  const isCelebrate = state === "celebrate";
  const current = isCelebrate
    ? { src: celebrateSrc, blinkSrc: null as string | null }
    : states[state];
  const blinking = useNebulaBlink(!isCelebrate, Boolean(reduce));

  // 庆祝 2.2s 后自动回到待机（与客户端庆祝时长一致）
  useEffect(() => {
    if (!isCelebrate) return;
    const timer = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [isCelebrate]);

  return (
    <div className="cunxi-ip">
      <div className="cunxi-ip-stage">
        <motion.div
          className="cunxi-ip-motion"
          animate={
            reduce
              ? undefined
              : isCelebrate
                ? {
                    y: [0, -9, 0, -5, 0],
                    rotate: [0, 2, -2, 0],
                    scale: [1, 1.05, 1, 1.03, 1],
                  }
                : { y: [0, -4, 0], scale: [1, 1.012, 1] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : isCelebrate
                ? { duration: 2.2, ease: "easeOut" }
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <motion.div
            className="cunxi-ip-figure"
            role="img"
            aria-label={`${label} · 可交互状态演示`}
            whileHover={reduce ? undefined : { scale: 1.05 }}
            whileTap={reduce ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <div className="cunxi-ip-stack">
              {current.src ? (
                <img
                  key={state}
                  className="cunxi-ip-main-img"
                  src={current.src}
                  alt={label}
                  draggable={false}
                  decoding="async"
                />
              ) : (
                <div className="cunxi-ip-placeholder">
                  <strong>XING YUN</strong>
                  <em>{label}</em>
                  <small>待补充 · ip/nebula-ai-*.svg</small>
                </div>
              )}
              {current.src && current.blinkSrc ? (
                <img
                  className={`cunxi-ip-blink-img${blinking ? " is-blinking" : ""}`}
                  src={current.blinkSrc}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  decoding="async"
                />
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="cunxi-ip-controls" role="group" aria-label="星云状态演示">
        {STATE_BUTTONS.map((s) => (
          <button
            key={s.key}
            type="button"
            className={!isCelebrate && state === s.key ? "is-active" : undefined}
            aria-pressed={!isCelebrate && state === s.key}
            onClick={() => setState(s.key)}
          >
            {s.label}
            <span>{s.en}</span>
          </button>
        ))}
        <button
          type="button"
          className={`is-celebrate${isCelebrate ? " is-active" : ""}`}
          aria-pressed={isCelebrate}
          onClick={() => setState("celebrate")}
        >
          庆祝
          <span>Celebrate</span>
        </button>
      </div>

      <p className="cunxi-small" style={{ marginTop: 12, textAlign: "center" }}>
        悬停 / 点击可交互，状态可切换；素材与 App 当前版本一致，动效为网页端复刻。
        系统开启「减少动态效果」时仅保留静态形象。
      </p>
    </div>
  );
}
