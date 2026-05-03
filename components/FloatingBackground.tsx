"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export const FloatingBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll(".floating-element");

    elements.forEach((el, i) => {
      // Set initial random positions only on client
      gsap.set(el, {
        width: gsap.utils.random(100, 500),
        height: gsap.utils.random(100, 500),
        left: gsap.utils.random(0, 100) + "%",
        top: gsap.utils.random(0, 100) + "%",
        opacity: 0.15,
      });

      // Continuous random movement
      gsap.to(el, {
        x: "random(-150, 150)",
        y: "random(-150, 150)",
        rotation: "random(-360, 360)",
        duration: "random(15, 25)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.2,
      });

      // Continuous pulse
      gsap.to(el, {
        scale: "random(0.8, 1.2)",
        opacity: "random(0.1, 0.3)",
        duration: "random(3, 6)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="floating-element absolute rounded-full blur-[80px]"
          style={{
            backgroundColor: i % 2 === 0 ? "#0d3b3c" : "#6b8c8d",
            opacity: 0, // Start invisible to avoid pop-in before GSAP sets positions
          }}
        />
      ))}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
    </div>
  );
};
