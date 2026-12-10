import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import type { Drama } from "@/lib/drama-types";


// Distance of a slide from the active one, wrapped so the nearest side wins.
function offsetOf(index: number, active: number, count: number) {
  let diff = (index - active) % count;
  if (diff > count / 2) diff -= count;
  if (diff < -count / 2) diff += count;
  return diff;
}

function slideStyle(offset: number): CSSProperties {
  const side = Math.sign(offset);
  const distance = Math.abs(offset);
  const base: CSSProperties = {

    cursor: "pointer",
    transformStyle: "preserve-3d",

    transition: "transform 500ms cubic-bezier(0.23, 1, 0.32, 1), opacity 400ms",
  };
  if (distance === 0) {
    return {
      ...base,
      zIndex: 30,
      opacity: 1,
      transform: "translateX(calc(-50% + 0px)) translateY(-50%) translateZ(52px) scale(1) rotateY(0deg)",
      boxShadow: "var(--hero-shadow-active)",
    };
  }
  if (distance === 1) {
    return {
      ...base,
      zIndex: 20,
      opacity: 1,
      transform: `translateX(calc(-50% + ${side * 340}px)) translateY(-50%) translateZ(-34px) scale(0.92) rotateY(${-side * 26}deg)`,
      boxShadow: "var(--hero-shadow-side)",
    };
  }
  if (distance === 2) {
    return {
      ...base,
      zIndex: 10,
      opacity: 0.7,
      transform: `translateX(calc(-50% + ${side * 602}px)) translateY(-50%) translateZ(-92px) scale(0.84) rotateY(${-side * 32}deg)`,
      boxShadow: "var(--hero-shadow-side)",
    };
  }
  return {
    ...base,
    zIndex: 0,
    opacity: 0,
    pointerEvents: "none",
    transform: "translateX(calc(-50% + 0px)) translateY(-50%) translateZ(-150px) scale(0.5) rotateY(0deg)",
    boxShadow: "var(--hero-shadow-side)",
  };
}

const ARROW_CLASS =
  "hidden md:flex -translate-y-1/2 h-9 items-center justify-center rounded-full bg-ink-foreground/10 hover:bg-ink-foreground/20 text-ink-foreground transition-colors absolute top-1/2 w-9 z-40";

/** The big carousel on the home page; its slides are the dramas the backend features. */
export function HeroCarousel({ slides }: { slides: Drama[] }) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const current = slides[active] ?? slides[0];
  if (!current) return null;
  const go = (step: number) => setActive((value) => (value + step + count) % count);

  return (
    <>
      <div
        className="mx-auto relative h-[360px] w-[270px] sm:h-[453px] sm:w-[340px]"
        style={{ perspective: "1100px", perspectiveOrigin: "50% 50%" }}
      >
        {slides.map((slide, index) => {
          const offset = offsetOf(index, active, count);
          return (
            <div
              key={slide.slug}
              className="absolute top-1/2 left-1/2 h-full w-full overflow-hidden rounded-lg motion-reduce:transition-none"
              style={slideStyle(offset)}
              aria-hidden={Math.abs(offset) > 2}
              onClick={() => setActive(index)}
            >
              {Math.abs(offset) <= 1 && <img
                className="w-full object-cover"
                style={{ height: "100%", display: "block" }}
                alt={slide.title}
                draggable={false}
                loading={offset === 0 ? "eager" : "lazy"}
                fetchPriority={offset === 0 ? "high" : "low"}
                width={340}
                height={453}
                src={slide.poster}
              />}
              <div
                className="absolute inset-0 flex flex-col justify-end items-center bg-linear-to-t from-ink/50 via-ink/15 to-transparent px-3.5 py-4"
              >
                {offset === 0 && (
                  <Link
                    to="/drama/$slug"
                    params={{ slug: slide.slug }}
                    className="flex w-fit items-center gap-1.5 rounded-md bg-ink-foreground px-4 py-2 text-sm font-bold text-ink"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <svg fill="currentColor" height="12" viewBox="0 0 20 20" width="12" aria-hidden="true">
                      <path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" />
                    </svg>
                    Play Now
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="hidden md:block px-4 text-center max-w-[544px]" style={{ margin: "48px auto 0px" }}>
        <div className="items-center justify-center" style={{ height: "30px", display: "flex" }}>
          <h2 className="text-ink-foreground font-bold leading-tight line-clamp-1 w-full" style={{ fontSize: "20px" }}>
            {current.title}
          </h2>
        </div>
        <div className="overflow-hidden" style={{ height: "60px", marginTop: "8px" }}>
          <p className="text-ink-foreground/50 line-clamp-3 w-full" style={{ fontSize: "13px", lineHeight: "20px" }}>
            {current.description}
          </p>
        </div>
      </div>
      <Button variant="ghost" size="icon" className={`${ARROW_CLASS} left-8`} aria-label="Previous" type="button" onClick={() => go(-1)}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </Button>
      <Button variant="ghost" size="icon" className={`${ARROW_CLASS} right-8`} aria-label="Next" type="button" onClick={() => go(1)}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </Button>
      <div className="flex items-center justify-center mt-5 gap-1.5">
        {slides.map((slide, index) => (
          <Button
            key={slide.slug}
            variant="ghost"
            size="icon"
            className={
              index === active
                ? "h-1.5 p-0 rounded-full transition-all duration-300 w-5 bg-primary"
                : "h-1.5 p-0 rounded-full transition-all duration-300 w-1.5 bg-ink-foreground/25 hover:bg-ink-foreground/50"
            }
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            type="button"
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </>
  );
}
