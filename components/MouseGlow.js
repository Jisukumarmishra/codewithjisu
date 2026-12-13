"use client";
import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const containerRef = useRef(null);
  const glowOrbRef = useRef(null);
  const glowOrbSecRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let currentXS = targetX;
    let currentYS = targetY;
    let rafId;

    function animateOrbs() {
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      currentXS += (targetX - currentXS) * 0.055;
      currentYS += (targetY - currentYS) * 0.055;

      if (glowOrbRef.current) {
        glowOrbRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (glowOrbSecRef.current) {
        glowOrbSecRef.current.style.transform = `translate3d(${currentXS}px, ${currentYS}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animateOrbs);
    }
    rafId = requestAnimationFrame(animateOrbs);

    function onMouseMove(e) {
      const rect = container.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      // Header par mouse jaye toh glow hide ho jaye
      if (e.clientY < rect.top) {
        container.style.opacity = "0";
      } else {
        container.style.opacity = "1";
      }
    }

    function onMouseLeave() {
      container.style.opacity = "0";
    }

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: "80px", // Apne Header/Navbar ki height ke hisaab se adjust kar lena (70px - 85px)
        left: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
        transition: "opacity 0.3s ease",
      }}
    >
      {/* Primary Blue Glow */}
      <div
        ref={glowOrbRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "480px",
          height: "480px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, rgba(59, 130, 246, 0.05) 45%, transparent 70%)",
          filter: "blur(40px)",
          willChange: "transform",
        }}
      />

      {/* Secondary Purple Glow */}
      <div
        ref={glowOrbSecRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, transparent 70%)",
          filter: "blur(45px)",
          willChange: "transform",
        }}
      />
    </div>
  );
}