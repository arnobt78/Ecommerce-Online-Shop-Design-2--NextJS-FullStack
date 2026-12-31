"use client";

import {
  Children,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const REEL_SPEED_PX_PER_SEC = 32;

export function InfiniteFilmReel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const items = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [nudge, setNudge] = useState(0);
  const [durationSec, setDurationSec] = useState(90);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateDuration = () => {
      const halfWidth = track.scrollWidth / 2;
      setDurationSec(Math.max(48, halfWidth / REEL_SPEED_PX_PER_SEC));
    };

    updateDuration();
    const observer = new ResizeObserver(updateDuration);
    observer.observe(track);
    return () => observer.disconnect();
  }, [items.length]);

  if (items.length === 0) return null;

  const loopItems = [...items, ...items];

  return (
    <div
      className={`film-reel ${paused ? "is-paused" : ""} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <button
        type="button"
        className="film-reel-arrow film-reel-arrow-left"
        aria-label="Scroll left"
        onMouseEnter={() => setPaused(true)}
        onClick={() => setNudge((value) => value + 1)}
      >
        <svg
          className="w-8 h-8 text-gray-400 hover:text-gray-700"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <div className="film-reel-viewport">
        <div
          ref={trackRef}
          className="film-reel-track"
          style={{
            animationDuration: `${durationSec}s`,
            animationDelay: `${-nudge * 2.4}s`,
          }}
        >
          {loopItems.map((child, index) => (
            <div className="film-reel-item" key={index}>
              {child}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="film-reel-arrow film-reel-arrow-right"
        aria-label="Scroll right"
        onMouseEnter={() => setPaused(true)}
        onClick={() => setNudge((value) => value - 1)}
      >
        <svg
          className="w-8 h-8 text-gray-400 hover:text-gray-700"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
}
