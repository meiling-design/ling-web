import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AssetFrame } from "./AssetFrame";

export interface PhoneCarouselItem {
  key: string;
  src: string | null;
  label: string;
  caption?: string;
  subcaption?: string;
}

interface PhoneCarouselProps {
  items: PhoneCarouselItem[];
  onOpen?: (src: string) => void;
}

/**
 * 原生 scroll-snap 手机截图轮播：
 * 拖拽 / 左右箭头 / 指示器 / 键盘方向键切换，点击手机框放大。
 * 仅动画 transform / opacity；减少动效时平滑滚动降级为直接跳转。
 */
export function PhoneCarousel({ items, onOpen }: PhoneCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const count = items.length;

  const updateIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth;
    if (!width) return;
    setIndex(Math.round(track.scrollLeft / width));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateIndex, { passive: true });
    return () => track.removeEventListener("scroll", updateIndex);
  }, [updateIndex]);

  const scrollToIndex = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(count - 1, i));
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [count, reduce],
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToIndex(index - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToIndex(index + 1);
      }
    },
    [index, scrollToIndex],
  );

  if (count === 0) return null;

  return (
    <div className="cunxi-carousel">
      <div
        ref={trackRef}
        className="cunxi-carousel-track"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="产品界面轮播"
        onKeyDown={onKeyDown}
      >
        {items.map((item, i) => (
          <div
            key={item.key}
            className="cunxi-carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`第 ${i + 1} 张，共 ${count} 张`}
          >
            <div className="cunxi-carousel-phone">
              <AssetFrame
                variant="phone"
                src={item.src}
                label={item.label}
                hint="9 : 19 · 390 × 844"
                onOpen={onOpen}
              />
            </div>
            {(item.caption || item.subcaption) && (
              <div className="cunxi-phone-caption">
                {item.caption && <strong>{item.caption}</strong>}
                {item.subcaption && <span>{item.subcaption}</span>}
              </div>
            )}
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            className="cunxi-carousel-btn cunxi-carousel-btn--prev"
            onClick={() => scrollToIndex(index - 1)}
            disabled={index === 0}
            aria-label="上一张"
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>
          <button
            type="button"
            className="cunxi-carousel-btn cunxi-carousel-btn--next"
            onClick={() => scrollToIndex(index + 1)}
            disabled={index === count - 1}
            aria-label="下一张"
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>

          <div className="cunxi-carousel-dots" role="tablist" aria-label="轮播指示器">
            {items.map((item, i) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`第 ${i + 1} 张`}
                className={`cunxi-carousel-dot${i === index ? " is-active" : ""}`}
                onClick={() => scrollToIndex(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
