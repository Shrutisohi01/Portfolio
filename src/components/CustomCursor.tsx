import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

function CustomCursor() {
  const [isHoveringLink, setIsHoveringLink] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const sparkleId = useRef(0);
  const lastSparkleTime = useRef(0);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsTouchDevice(!hoverCapable);
    if (!hoverCapable) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);

      if (!reducedMotion) {
        const now = Date.now();
        if (now - lastSparkleTime.current > 90) {
          lastSparkleTime.current = now;
          const id = sparkleId.current++;
          setSparkles((prev) => [
            ...prev.slice(-10),
            {
              id,
              x: e.clientX + (Math.random() * 16 - 8),
              y: e.clientY + (Math.random() * 16 - 8),
              size: 6 + Math.random() * 6,
              rotation: Math.random() * 360,
            },
          ]);
          setTimeout(() => {
            setSparkles((prev) => prev.filter((s) => s.id !== id));
          }, 1000);
        }
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHoveringLink(!!target.closest("a, button, [role='button']"));
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (isTouchDevice) return null;

  return (
    <>
      <AnimatePresence>
        {sparkles.map((s) => (
          <motion.svg
            key={s.id}
            initial={{ opacity: 1, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1.1, y: s.y + 14 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              position: "fixed",
              left: s.x,
              top: s.y,
              rotate: s.rotation,
              width: s.size * 4,
              height: s.size * 4,
              pointerEvents: "none",
              zIndex: 9998,
            }}
            viewBox="0 0 20 20"
          >
            <path
              d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z"
              fill="var(--pink-strong)"
            />
          </motion.svg>
        ))}
      </AnimatePresence>

      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
      >
        <motion.svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          animate={{ scale: isHoveringLink ? 1.4 : 1, rotate: isHoveringLink ? 12 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <path
            d="M16 2l3.5 9.2L29 13l-7.5 6.3L23.8 30 16 24.2 8.2 30l2.3-10.7L3 13l9.5-1.8L16 2Z"
            fill="var(--pink)"
          />
        </motion.svg>
      </motion.div>
    </>
  );
}

export default CustomCursor;