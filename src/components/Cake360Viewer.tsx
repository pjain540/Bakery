"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCw } from "lucide-react";

interface Cake360ViewerProps {
  images: string[];
  alt: string;
}

export function Cake360Viewer({ images, alt }: Cake360ViewerProps) {
  const [angle, setAngle] = useState(0); // 0 to 359 degrees
  const [autoSpin, setAutoSpin] = useState(false);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startAngle = useRef(0);

  useEffect(() => {
    if (!autoSpin) return;
    const id = setInterval(() => {
      setAngle((prev) => (prev + 2) % 360);
    }, 30);
    return () => clearInterval(id);
  }, [autoSpin]);

  const frameIdx = Math.floor(((angle % 360) / 360) * images.length) % images.length;
  // Subtle 3D perspective tilt within each 90-deg quadrant
  const sectorSpan = 360 / Math.max(1, images.length);
  const localProgress = ((angle % sectorSpan) / sectorSpan) - 0.5; // -0.5 to 0.5
  const tiltY = localProgress * 18; // -9deg to +9deg smooth 3D turn

  const onPointerDown = (e: React.PointerEvent) => {
    setAutoSpin(false);
    dragging.current = true;
    startX.current = e.clientX;
    startAngle.current = angle;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const delta = e.clientX - startX.current;
    const next = (startAngle.current + Math.round(delta * 0.9)) % 360;
    setAngle(next < 0 ? next + 360 : next);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div className="space-y-3">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#38231E] border-2 border-[#D6B477]/50 cursor-grab active:cursor-grabbing select-none"
        style={{ perspective: "1000px" }}
      >
        <img
          src={images[frameIdx] || images[0]}
          alt={`${alt} — ${angle}° view`}
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-150"
          style={{ transform: `rotateY(${tiltY}deg) scale(1.04)` }}
        />

        {/* Top 360° Badge */}
        <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#38231E]/85 text-[#D6B477] text-[10px] uppercase tracking-[0.2em] font-semibold flex items-center gap-1.5 backdrop-blur-sm border border-[#D6B477]/40">
          <RotateCw className={`w-3.5 h-3.5 ${autoSpin ? "animate-spin" : ""}`} />
          360° Turntable • {angle}°
        </div>

        {/* Bottom Controls */}
        <div className="absolute inset-x-3 bottom-3 bg-[#38231E]/85 backdrop-blur-sm rounded-full px-4 py-2 border border-[#D6B477]/40 flex items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setAutoSpin((s) => !s);
            }}
            className="text-[#D6B477] hover:text-[#FFF8EF] flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold shrink-0"
          >
            {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {autoSpin ? "Pause" : "Auto-Spin"}
          </button>
          <input
            type="range"
            min={0}
            max={359}
            value={angle}
            onPointerDown={(e) => e.stopPropagation()}
            onChange={(e) => {
              setAutoSpin(false);
              setAngle(Number(e.target.value));
            }}
            aria-label="Rotate cake 360 degrees"
            className="flex-1 accent-[#D6B477] h-1.5 cursor-pointer"
          />
          <span className="text-[10px] font-mono text-[#FFF8EF]/80 w-9 text-right">{angle}°</span>
        </div>
      </div>

      <p className="text-[11px] text-center text-[#38231E]/65">
        Drag left or right on the cake, use the slider, or tap Auto-Spin to inspect all angles.
      </p>
    </div>
  );
}
