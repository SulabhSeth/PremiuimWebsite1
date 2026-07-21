"use client";

import { useEffect, useRef } from "react";
import Image, { ImageProps } from "next/image";
import gsap from "gsap";

type RevealImageProps = ImageProps & {
  containerClassName?: string;
};

export default function RevealImage({
  containerClassName = "",
  className = "",
  ...props
}: RevealImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const image = imageRef.current;

    if (!wrapper || !image) return;

    gsap.set(wrapper, {
      clipPath: "inset(100% 0% 0% 0%)",
    });

    gsap.set(image, {
      scale: 1.3,
    });

    const tl = gsap.timeline();

    tl.to(wrapper, {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.4,
      ease: "power4.out",
    }).to(
      image,
      {
        scale: 1,
        duration: 1.6,
        ease: "power3.out",
      },
      0
    );
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`overflow-hidden ${containerClassName}`}
    >
      <div ref={imageRef}>
        <Image
          {...props}
          className={`h-full w-full object-cover ${className}`}
        />
      </div>
    </div>
  );
}