"use client";

import { RefObject, useEffect } from "react";
import { gsap, ScrollTrigger, initGSAP } from "../lib/gsap";

interface UseParallaxOptions {
  y?: number;
  scrub?: number | boolean;
  start?: string;
  end?: string;
}

export function useParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    y = -120,
    scrub = 1.5,
    start = "top bottom",
    end = "bottom top",
  }: UseParallaxOptions = {}
) {
  useEffect(() => {
    initGSAP();

    const element = ref.current;
    if (!element) return;

    const animation = gsap.to(element, {
      y,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start,
        end,
        scrub,
      },
    });

    return () => {
      animation.kill();
    };
  }, [ref, y, scrub, start, end]);
}