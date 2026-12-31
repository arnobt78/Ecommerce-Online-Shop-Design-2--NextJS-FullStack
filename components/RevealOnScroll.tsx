"use client";

// Viewport reveal helper. Content starts hidden, then fades and rises into place.
import {
  Children,
  Fragment,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setPlaying(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      // Threshold 0 so tall sections still reveal when any part enters view.
      { threshold: 0, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll ${playing ? "is-playing" : ""} ${className}`}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}

export function RevealStagger({
  children,
  className = "",
  stepMs = 50,
}: {
  children: ReactNode;
  className?: string;
  stepMs?: number;
}) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) =>
        child == null ? null : (
          <RevealOnScroll delayMs={index * stepMs}>{child}</RevealOnScroll>
        )
      )}
    </div>
  );
}

export function RevealWords({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  const ref = useRef<HTMLSpanElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setPlaying(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`reveal-words ${playing ? "is-playing" : ""} ${className}`}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className="reveal-word"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}
