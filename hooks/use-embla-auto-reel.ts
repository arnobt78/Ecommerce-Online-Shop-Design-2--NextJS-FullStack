"use client";

import { useEffect, useRef } from "react";
import type { EmblaCarouselType } from "embla-carousel";

export function useEmblaAutoReel(
  emblaApi: EmblaCarouselType | undefined,
  delayMs = 2800
) {
  const pausedRef = useRef(false);

  useEffect(() => {
    if (!emblaApi) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!pausedRef.current) {
        emblaApi.scrollNext();
      }
    }, delayMs);

    return () => window.clearInterval(timer);
  }, [emblaApi, delayMs]);

  return {
    pause: () => {
      pausedRef.current = true;
    },
    resume: () => {
      pausedRef.current = false;
    },
  };
}
