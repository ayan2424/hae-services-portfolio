"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive 6-face GPU-accelerated 3D Smoked Amber-Gold Glass Cube
 * housing the client's transparent golden logo suspended cleanly in 3D space.
 */
export function Prism3DCube() {
  const cubeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = 0;
    let angleY = -26;
    let targetTiltX = -13;
    let currentTiltX = -13;
    let pointerOffsetY = 0;
    let currentOffsetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      pointerOffsetY = nx * 28;
      targetTiltX = -13 - ny * 14;
    };

    const handlePointerLeave = () => {
      pointerOffsetY = 0;
      targetTiltX = -13;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    const tick = () => {
      angleY += 0.28;
      currentTiltX += (targetTiltX - currentTiltX) * 0.055;
      currentOffsetY += (pointerOffsetY - currentOffsetY) * 0.055;

      if (cubeRef.current) {
        cubeRef.current.style.transform = `rotateX(${currentTiltX.toFixed(
          2
        )}deg) rotateY(${(angleY + currentOffsetY).toFixed(2)}deg)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="prism-scene pointer-events-none relative mx-auto flex items-center justify-center select-none"
    >
      {/* Warm molten amber-gold caustic light cast on the obsidian floor */}
      <div className="prism-floor-caustic" />

      {/* 3D Isometric Crystal Cube */}
      <div ref={cubeRef} className="prism-cube">
        {/* Outer Smoked Amber Optical Glass Faces */}
        <div className="prism-face prism-front" />
        <div className="prism-face prism-back" />
        <div className="prism-face prism-right" />
        <div className="prism-face prism-left" />
        <div className="prism-face prism-top" />
        <div className="prism-face prism-bottom" />

        {/* Inner Brushed Champagne-Gold Floor Pedestal Plate */}
        <div className="prism-pedestal-top" />

        {/* Alpha-Transparent Client Logo Suspended Inside 3D Crystal Space */}
        <div className="prism-logo-plane prism-logo-plane-a">
          <img
            src="/images/client-logo-alpha.png"
            alt=""
            className="prism-logo-img"
          />
        </div>
        <div className="prism-logo-plane prism-logo-plane-b">
          <img
            src="/images/client-logo-alpha.png"
            alt=""
            className="prism-logo-img"
          />
        </div>
      </div>
    </div>
  );
}
