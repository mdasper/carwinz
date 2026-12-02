import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { BEFORE_AFTER_ITEMS } from "../data";

function ComparisonSlider({ item }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, pct)));
  };

  return (
    <div className="glass-card overflow-hidden rounded-3xl p-4">
      <div
        ref={containerRef}
        onPointerDown={(e) => updatePosition(e.clientX)}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            updatePosition(e.clientX);
          }
        }}
        onClick={(e) => updatePosition(e.clientX)}
        style={{ touchAction: "pan-y" }}
        className="relative h-60 w-full cursor-ew-resize overflow-hidden rounded-2xl select-none sm:h-72"
      >
        {/* After Image (Base) */}
        {item.afterImage ? (
          <img
            src={item.afterImage}
            alt={`${item.title} After`}
            loading="lazy"
            style={{ filter: item.afterFilter }}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1F2528] to-[#14181A] p-6 text-center">
            <span className="rounded-full border border-[#FFC629]/40 bg-[#FFC629]/10 px-4 py-1 text-xs font-bold text-[#FFC629] uppercase">
              After Slot Ready
            </span>
            <p className="mt-2 text-xs text-slate-400">
              Add your real &ldquo;After&rdquo; photo in src/data.js
            </p>
          </div>
        )}

        {/* Before Image (Clipped + realistic dust/mud haze overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.title} Before`}
            loading="lazy"
            style={{ filter: item.beforeFilter }}
            className="h-full w-full object-cover"
            draggable={false}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-45 mix-blend-multiply"
            style={{
              backgroundImage:
                "radial-gradient(circle at 22% 72%, rgba(92,70,48,0.85), transparent 45%), radial-gradient(circle at 68% 35%, rgba(72,64,54,0.65), transparent 50%), radial-gradient(circle at 48% 82%, rgba(84,65,42,0.8), transparent 42%)",
            }}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
          {item.beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#FFC629] px-3 py-1 text-[11px] font-bold text-[#14181A]">
          {item.afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FFC629] shadow-[0_0_12px_#FFC629]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#14181A] bg-[#FFC629] text-[#14181A] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Range Input */}
      <input
        type="range"
        min={5}
        max={95}
        value={Math.round(position)}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare ${item.title}`}
        className="mt-3 w-full accent-[#FFC629]"
      />

      <div className="mt-2 px-1">
        <h3 className="font-display text-lg font-bold text-white">
          {item.title}
        </h3>
        <p className="text-xs text-slate-400">{item.subtitle}</p>
      </div>
    </div>
  );
}

export default function BeforeAfterSection() {
  return (
    <section
      id="before-after"
      className="bg-[#14181A] py-24"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-bold tracking-[0.24em] text-[#FFC629] uppercase">
            Real Transformation
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Before & <span className="text-[#FFC629]">After</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
            Drag the gold slider across each bay transformation to see the
            difference Car Winz detailing makes.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-3">
          {BEFORE_AFTER_ITEMS.map((item) => (
            <ComparisonSlider key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
