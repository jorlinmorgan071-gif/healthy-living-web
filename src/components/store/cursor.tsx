"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Premium custom cursor — dot + trailing ring, desktop (fine pointer) only.
 * Grows over interactive elements; never blocks clicks (pointer-events none).
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    // enable asynchronously so we don't call setState synchronously in the effect body
    const enableTimer = setTimeout(() => setEnabled(true), 0);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      setHovering(
        Boolean(
          target?.closest("a, button, [role='button'], input, textarea, select, [data-cursor='hover']")
        )
      );
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      clearTimeout(enableTimer);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* trailing ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden lg:block"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
      >
        <motion.div
          animate={{
            width: hovering ? 46 : 30,
            height: hovering ? 46 : 30,
            scale: pressed ? 0.8 : 1,
            borderColor: hovering ? "rgba(55,229,161,0.8)" : "rgba(245,247,250,0.35)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{ boxShadow: hovering ? "0 0 24px -4px rgba(24,183,122,0.6)" : undefined }}
        />
      </motion.div>
      {/* dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden lg:block"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      >
        <motion.div
          animate={{
            width: hovering ? 5 : 7,
            height: hovering ? 5 : 7,
            backgroundColor: hovering ? "#37E5A1" : "#F5F7FA",
          }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full"
        />
      </motion.div>
    </>
  );
}
