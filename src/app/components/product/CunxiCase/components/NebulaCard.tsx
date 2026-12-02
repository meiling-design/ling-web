import { motion, useReducedMotion } from "motion/react";
import { useNebulaBlink } from "./nebulaBlink";

interface NebulaCardProps {
  src: string | null;
  /** 闭眼图（viewBox 与 src 一致，叠层眨眼用） */
  blinkSrc?: string | null;
  label: string;
  caption: string;
  /** 呼吸浮动相位延迟（秒），让并列形象错开起伏 */
  breatheDelay?: number;
}

/**
 * 星云 IP 形象卡片（画廊用）。
 * 素材为客户端 App 真实调用的最新状态图（纯静态 SVG，<img> 加载无 id 冲突），
 * 动效在网页端复刻：3.6s 呼吸悬浮 + 3–5s 随机眨眼，reduced-motion 降级为静态。
 */
export function NebulaCard({ src, blinkSrc, label, caption, breatheDelay = 0 }: NebulaCardProps) {
  const reduce = useReducedMotion();
  const blinking = useNebulaBlink(Boolean(src && blinkSrc), Boolean(reduce));

  return (
    <figure className="cunxi-ip-card">
      <div className="cunxi-ip-card-stage">
        <motion.div
          className={reduce ? undefined : "cunxi-ip-card-breathe"}
          style={reduce ? undefined : { animationDelay: `${breatheDelay}s` }}
          whileHover={reduce ? undefined : { scale: 1.06 }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          role="img"
          aria-label={`${label} · ${caption}`}
        >
          <div className="cunxi-ip-stack">
            {src ? (
              <img src={src} alt={label} loading="lazy" decoding="async" draggable={false} />
            ) : (
              <div className="cunxi-ip-card-placeholder">
                <strong>XING YUN</strong>
                <em>{label}</em>
              </div>
            )}
            {src && blinkSrc ? (
              <img
                className={`cunxi-ip-blink-img${blinking ? " is-blinking" : ""}`}
                src={blinkSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            ) : null}
          </div>
        </motion.div>
      </div>
      <figcaption className="cunxi-ip-card-meta">
        <strong>{label}</strong>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
