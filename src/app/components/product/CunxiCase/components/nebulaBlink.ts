import { useEffect, useState } from "react";

/**
 * 星云眨眼调度（复刻客户端 AICopilotCharacter 行为）：
 * 静止时每 3–5 秒随机眨一次，闭眼过程 190ms。
 * 眨眼图与睁眼图 viewBox 完全一致，叠层淡入淡出，不产生布局位移。
 */
export function useNebulaBlink(enabled: boolean, reduceMotion: boolean) {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (!enabled || reduceMotion) return;
    let cancelled = false;
    const timers: number[] = [];
    const schedule = () => {
      const timer = window.setTimeout(
        () => {
          if (cancelled) return;
          setBlinking(true);
          timers.push(
            window.setTimeout(() => {
              if (!cancelled) setBlinking(false);
            }, 190),
          );
          schedule();
        },
        3000 + Math.random() * 2000,
      );
      timers.push(timer);
    };
    schedule();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [enabled, reduceMotion]);

  return blinking;
}
