import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";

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
    height: "453px",
    cursor: "pointer",
    transformStyle: "preserve-3d",
    borderRadius: "20px",
    transition: "transform 500ms cubic-bezier(0.23, 1, 0.32, 1), opacity 400ms",
  };
  if (distance === 0) {
    return {
      ...base,
      zIndex: 30,
      opacity: 1,
      transform: "translateX(calc(-50% + 0px)) translateY(-50%) translateZ(52px) scale(1) rotateY(0deg)",
      boxShadow: "rgba(0, 0, 0, 0.9) 0px 8px 40px",
    };
  }
  if (distance === 1) {
    return {
      ...base,
      zIndex: 20,
      opacity: 1,
      transform: `translateX(calc(-50% + ${side * 340}px)) translateY(-50%) translateZ(-34px) scale(0.92) rotateY(${-side * 26}deg)`,
      boxShadow: "rgba(0, 0, 0, 0.7) 0px 4px 20px",
    };
  }
  if (distance === 2) {
    return {
      ...base,
      zIndex: 10,
      opacity: 0.7,
      transform: `translateX(calc(-50% + ${side * 602}px)) translateY(-50%) translateZ(-92px) scale(0.84) rotateY(${-side * 32}deg)`,
      boxShadow: "rgba(0, 0, 0, 0.7) 0px 4px 20px",
    };
  }
  return {
    ...base,
    zIndex: 0,
    opacity: 0,
    pointerEvents: "none",
    transform: "translateX(calc(-50% + 0px)) translateY(-50%) translateZ(-150px) scale(0.5) rotateY(0deg)",
    boxShadow: "rgba(0, 0, 0, 0.7) 0px 4px 20px",
  };
}

const ARROW_CLASS =
  "hidden md:flex -translate-y-1/2 h-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors absolute top-1/2 w-9 z-40";

/** The big carousel on the home page; its slides are the dramas the backend features. */
export function HeroCarousel({ slides }: { slides: Drama[] }) {
  const count = slides.length;
  const [active, setActive] = useState(Math.min(2, Math.max(count - 1, 0)));
  const current = slides[active] ?? slides[0];
  if (!current) return null;
  const go = (step: number) => setActive((value) => (value + step + count) % count);

  return (
    <>
      <div
        className="mx-auto relative w-[340px]"
        style={{ height: "453px", perspective: "1100px", perspectiveOrigin: "50% 50%" }}
      >
        {slides.map((slide, index) => {
          const offset = offsetOf(index, active, count);
          return (
            <div
              key={slide.slug}
              className="absolute top-1/2 left-1/2 w-[340px] overflow-hidden"
              style={slideStyle(offset)}
              aria-hidden={Math.abs(offset) > 2}
              onClick={() => setActive(index)}
            >
              <img
                className="w-full object-cover"
                style={{ height: "100%", display: "block" }}
                alt={slide.title}
                draggable={false}
                loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                src={slide.poster}
              />
              <div
                className="absolute inset-0 flex-col justify-end items-center"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.15) 45%, transparent 70%)",
                  display: "flex",
                  padding: "16px 14px",
                }}
              >
                {offset === 0 && (
                  <Link
                    to="/drama/$slug"
                    params={{ slug: slide.slug }}
                    className="items-center w-fit"
                    style={{
                      background: "rgb(255, 255, 255)",
                      border: "none",
                      borderRadius: "6px",
                      color: "rgb(0, 0, 0)",
                      cursor: "pointer",
                      display: "flex",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 700,
                      padding: "8px 16px",
                      textDecoration: "none",
                    }}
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
          <h2 className="text-white font-bold leading-tight line-clamp-1 w-full" style={{ fontSize: "20px" }}>
            {current.title}
          </h2>
        </div>
        <div className="overflow-hidden" style={{ height: "60px", marginTop: "8px" }}>
          <p className="text-white/50 line-clamp-3 w-full" style={{ fontSize: "13px", lineHeight: "20px" }}>
            {current.description}
          </p>
        </div>
      </div>
      <button className={`${ARROW_CLASS} left-8`} aria-label="Previous" type="button" onClick={() => go(-1)}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button className={`${ARROW_CLASS} right-8`} aria-label="Next" type="button" onClick={() => go(1)}>
        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <div className="flex items-center justify-center mt-5 gap-1.5">
        {slides.map((slide, index) => (
          <button
            key={slide.slug}
            className={
              index === active
                ? "h-1.5 rounded-full transition-all duration-300 w-5 bg-[#f70367]"
                : "h-1.5 rounded-full transition-all duration-300 w-1.5 bg-white/25 hover:bg-white/50"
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
