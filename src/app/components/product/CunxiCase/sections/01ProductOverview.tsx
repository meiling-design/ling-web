import { useEffect, useRef, useState, type CSSProperties, type Ref } from "react";
import { useReducedMotion } from "motion/react";
import { cunxiAssets } from "../../../../cunxiAssets";
import { AssetFrame } from "../components/AssetFrame";
import { Reveal } from "../components/Reveal";

const claims = ["看见能力", "理解差距", "持续成长"];

const infoRows = [
  { label: "产品名称", value: "寸隙 CUNXI" },
  { label: "产品类型", value: "AI 职业成长产品" },
  { label: "产品形态", value: "移动端 App" },
  { label: "目标用户", value: "职业探索者、转岗者、求职准备者" },
  { label: "核心能力", value: "职业资产、多岗位分析、能力差距分析、AI 对话" },
  { label: "技术架构", value: "Flutter + FastAPI + LangGraph" },
  { label: "项目阶段", value: "已开放外部用户体验" },
];

interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  caption: string;
  /** 铺满整屏裁切时的焦点位置（object-position） */
  focus?: string;
  /** 窄屏竖屏裁切时的焦点位置，缺省沿用 focus */
  focusMobile?: string;
}

const heroPrimary = cunxiAssets.brand.hero;
/** 轮播第二张：优先双屏 Banner 展板，缺图时回退旧双屏图 */
const heroSecondary = cunxiAssets.brand.banner ?? cunxiAssets.brand.showcase;

const heroSlides: HeroSlide[] = [];

if (heroPrimary) {
  heroSlides.push({
    src: heroPrimary,
    alt: "寸隙 CUNXI 品牌主视觉 —— Infinite in Between",
    label: "品牌主视觉 / Brand Hero",
    caption: "于寸隙间，见无限可能",
    focus: "center 50%",
    /* 竖屏裁切时取右侧光隙，避免截断左侧标语文字 */
    focusMobile: "74% center",
  });
}

if (heroSecondary) {
  heroSlides.push({
    src: heroSecondary,
    alt: "寸隙 CUNXI 双屏 Banner —— 注册页与首页，星云 IP 环绕",
    label: "双屏展示 / Dual Screen",
    caption: "注册页与首页，星云 IP 环绕",
    /* 双屏构图上下留白较少，略向下取景避免切掉手机底部 */
    focus: "center 60%",
    focusMobile: "center 60%",
  });
}

function HeroCarousel({ slides, containerRef }: { slides: HeroSlide[]; containerRef?: Ref<HTMLDivElement> }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused || slides.length < 2) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduce, slides.length]);

  if (slides.length === 0) return null;

  const active = slides[index] ?? slides[0];

  return (
    <>
      <div
        ref={containerRef}
        className="cunxi-hero-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="寸隙品牌主视觉轮播"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {slides.map((slide, slideIndex) => {
          const isActive = slideIndex === index;
          return (
            <div
              key={slide.label}
              className={`cunxi-hero-slide${isActive ? " is-active" : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} / ${slides.length}`}
              aria-hidden={!isActive}
            >
              <img
                className="cunxi-hero-slide-img"
                src={slide.src}
                alt={slide.alt}
                style={
                  slide.focus
                    ? ({
                        "--cx-hero-focus": slide.focus,
                        "--cx-hero-focus-mobile": slide.focusMobile ?? slide.focus,
                      } as CSSProperties)
                    : undefined
                }
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>
          );
        })}

        <div className="cunxi-hero-carousel-ui">
          <div className="cunxi-hero-carousel-pill">
            <div className="cunxi-hero-carousel-dots">
              {slides.map((slide, slideIndex) => (
                <button
                  key={slide.label}
                  type="button"
                  className={`cunxi-hero-carousel-dot${slideIndex === index ? " is-active" : ""}`}
                  aria-label={`查看第 ${slideIndex + 1} 张：${slide.label}`}
                  aria-current={slideIndex === index ? "true" : undefined}
                  onClick={() => setIndex(slideIndex)}
                />
              ))}
            </div>
            <span className="cunxi-hero-carousel-count">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <div className="cunxi-shell">
        <div className="cunxi-hero-caption">
          <p className="cunxi-small">
            {active.label} —— {active.caption}
          </p>
          <div className="cunxi-tag-row">
            <span className="cunxi-tag">Product Design</span>
            <span className="cunxi-tag">AI Product</span>
            <span className="cunxi-tag">Flutter</span>
          </div>
        </div>
      </div>
    </>
  );
}

interface ProductOverviewProps {
  onOpenImage?: (src: string) => void;
  /** 主视觉是否仍占据视口（用于隐藏章节导航） */
  onHeroInViewChange?: (inView: boolean) => void;
}

export function ProductOverview({ onOpenImage, onHeroInViewChange }: ProductOverviewProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!onHeroInViewChange) return;
    const el = heroRef.current;
    if (!el) {
      onHeroInViewChange(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        onHeroInViewChange(entry.isIntersecting && entry.intersectionRatio >= 0.2);
      },
      { threshold: [0, 0.2] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onHeroInViewChange]);

  return (
    <section id="product-overview" className="cunxi-hero">
      <h1 className="sr-only">寸隙 CUNXI — AI 职业成长产品</h1>

      {heroSlides.length > 0 ? (
        <HeroCarousel slides={heroSlides} containerRef={heroRef} />
      ) : (
        <div className="cunxi-shell">
          <div className="cunxi-hero-visual">
            <AssetFrame
              label="品牌主视觉 / Brand Hero"
              hint="2048 × 1152 · 16:9"
              ratio="16 / 9"
            />
          </div>
        </div>
      )}

      <div className="cunxi-shell">
        <div className="cunxi-split" style={{ marginTop: 72 }}>
          <div>
            <Reveal delay={0.06}>
              <p className="cunxi-eyebrow">产品介绍 / What is CUNXI</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="cunxi-lede">
                寸隙是一款以个人职业资产为基础的 AI 职业成长产品。
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="cunxi-body">
                工作经历、项目经验与技能，是一个人职业能力的重要组成部分，但这些信息往往分散在不同简历和工作记录中，
                难以形成完整的自我认知。
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="cunxi-body">
                寸隙将这些信息组织为可持续积累的职业资产，通过多岗位匹配、能力差距分析与 AI 对话，
                帮助用户理解已有经历与目标岗位之间的关系，并探索下一步的发展方向。
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="cunxi-eyebrow" style={{ marginTop: 24 }}>
                产品主张 / Product Proposition
              </p>
              <div className="cunxi-tag-row" style={{ marginTop: 12 }}>
                {claims.map((claim) => (
                  <span key={claim} className="cunxi-tag cunxi-tag--accent">
                    {claim}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="cunxi-overview-visual">
            <Reveal delay={0.06}>
              <p className="cunxi-eyebrow">产品基本信息 / Product Facts</p>
            </Reveal>
            {infoRows.map((row, index) => (
              <Reveal key={row.label} delay={0.04 * index}>
                <div className="cunxi-overview-row">
                  <span>{row.label}</span>
                  <div>
                    <strong>{row.value}</strong>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 72 }}>
          <Reveal>
            <p className="cunxi-eyebrow">产品整体预览 / Product Overview</p>
          </Reveal>
          <Reveal delay={0.06}>
            <AssetFrame
              src={cunxiAssets.brand.appIso ?? cunxiAssets.brand.system}
              alt="寸隙 App 页面整体展示 —— 登录、创建账号、首页、职业分析、能力差距与 AI 对话"
              label="产品整体预览 / Product Overview"
              hint="5826 × 3120 · 多屏展示"
              ratio="5826 / 3120"
              onOpen={onOpenImage}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="cunxi-screen-note cunxi-small">
              职业旅程、分析、AI 与我的四个一级 Tab，构成寸隙的核心使用路径。
              各页面的信息职责与用户流程在「04 产品架构」中展开。
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
