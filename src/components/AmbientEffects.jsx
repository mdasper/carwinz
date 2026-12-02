import { useEffect, useState } from "react";

const BUBBLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 8.4 + 3) % 96}%`,
  size: 10 + (i % 4) * 7,
  duration: `${11 + (i % 5) * 3}s`,
  delay: `${(i % 6) * 1.4}s`,
}));

const SPARKLES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: `${(i * 9.7 + 5) % 92}%`,
  top: `${(i * 11.3 + 8) % 85}%`,
  size: 10 + (i % 3) * 5,
  duration: `${2.4 + (i % 4) * 0.7}s`,
  delay: `${(i % 5) * 0.6}s`,
}));

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest("a, button, input, select, textarea, [data-cursor='pointer']")
      );
      setHovering(isInteractive);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFC629]/80 transition-transform duration-150 ease-out"
        style={{
          left: pos.x,
          top: pos.y,
          width: hovering ? 44 : 28,
          height: hovering ? 44 : 28,
          backgroundColor: hovering ? "rgba(255, 198, 41, 0.12)" : "transparent",
        }}
      />
      <div
        className="pointer-events-none fixed z-[90] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFC629] shadow-[0_0_10px_#FFC629]"
        style={{ left: pos.x, top: pos.y }}
      />
    </>
  );
}

export function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Floating foam bubbles */}
      {BUBBLES.map((b) => (
        <span
          key={`b-${b.id}`}
          className="animate-float-up absolute -bottom-10 rounded-full border border-white/25 bg-gradient-to-br from-white/20 to-transparent"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            "--float-duration": b.duration,
            "--float-delay": b.delay,
          }}
        />
      ))}

      {/* Gold sparkle stars */}
      {SPARKLES.map((s) => (
        <svg
          key={`s-${s.id}`}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="animate-sparkle absolute text-[#FFC629]/70"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            "--sparkle-duration": s.duration,
            "--sparkle-delay": s.delay,
          }}
        >
          <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
        </svg>
      ))}
    </div>
  );
}
