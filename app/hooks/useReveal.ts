"use client";

import { useEffect, RefObject } from "react";
import { gsap, ScrollTrigger, initGSAP } from "../lib/gsap";

type Direction = "up" | "down" | "left" | "right";

interface RevealOptions {
  direction?: Direction;
  distance?: number;
  duration?: number;
  delay?: number;
  start?: string;
  once?: boolean;
}

export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    direction = "up",
    distance = 80,
    duration = 1,
    delay = 0,
    start = "top 85%",
    once = true,
  }: RevealOptions = {}
) {
  useEffect(() => {
    initGSAP();

    const element = ref.current;
    if (!element) return;

    const x =
      direction === "left"
        ? -distance
        : direction === "right"
        ? distance
        : 0;

    const y =
      direction === "up"
        ? distance
        : direction === "down"
        ? -distance
        : 0;

    const animation = gsap.fromTo(
      element,
      {
        opacity: 0,
        x,
        y,
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: element,
          start,
          once,
        },
      }
    );

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [ref, direction, distance, duration, delay, start, once]);
}