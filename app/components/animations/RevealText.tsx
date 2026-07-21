"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type RevealTextProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export default function RevealText({
  children,
  className = "",
  delay = 0,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      {
        y: 80,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        delay,
        ease: "power4.out",
      }
    );
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}