"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  RotateCw,
  ShoppingBag,
  Sparkles,
  Upload,
} from "lucide-react";
import { CustomCakeConfig } from "@/types";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

const SHAPES: { name: CustomCakeConfig["shape"]; note: string }[] = [
  { name: "Round", note: "Classic Parisian silhouette" },
  { name: "Square", note: "Modern architectural edge" },
  { name: "Heart", note: "Romantic sculpted contour (+₹150)" },
  { name: "Tiered", note: "Grand 2-tier celebration (+₹450)" },
];

const SIZES: { label: CustomCakeConfig["size"]; mult: number; serves: string }[] = [
  { label: "0.5 kg", mult: 1, serves: "4–6 guests" },
  { label: "1 kg", mult: 1.85, serves: "8–12 guests" },
  { label: "1.5 kg", mult: 2.65, serves: "14–18 guests" },
  { label: "2 kg", mult: 3.4, serves: "20–24 guests" },
  { label: "3 kg", mult: 4.9, serves: "32–36 guests" },
];

const FLAVOURS: { name: CustomCakeConfig["flavour"]; base: number; swatch: string }[] = [
  { name: "Chocolate", base: 750, swatch: "#38231E" },
  { name: "Vanilla", base: 650, swatch: "#FFF8EF" },
  { name: "Red Velvet", base: 780, swatch: "#7D1F30" },
  { name: "Butterscotch", base: 720, swatch: "#C88446" },
  { name: "Black Forest", base: 740, swatch: "#4B2620" },
  { name: "Rasmalai", base: 890, swatch: "#F5DEB3" },
  { name: "Gulab Jamun", base: 920, swatch: "#B87945" },
  { name: "Biscoff", base: 880, swatch: "#C47D44" },
  { name: "Pineapple", base: 680, swatch: "#F6D57A" },
];

const FROSTINGS = [
  "Belgian Dark Ganache",
  "Swiss Meringue Buttercream",
  "Whipped Mascarpone",
  "Saffron Cardamom Cream",
];
const FILLINGS = [
  "Hazelnut Praline Crunch",
  "Raspberry Rose Confit",
  "Salted Caramel",
  "Roasted Pistachio Cream",
  "Fresh Mango Compote",
];

const COLOR_THEMES = [
  { name: "Warm Ivory & Gold", hex: "#FFF8EF", shade: "#EADCC8", accent: "#D6B477" },
  { name: "Deep Burgundy Velvet", hex: "#581C2B", shade: "#3B101B", accent: "#D6B477" },
  { name: "Rose Blush", hex: "#EBCBC6", shade: "#D6ABA5", accent: "#B87945" },
  { name: "Dark Chocolate Noir", hex: "#38231E", shade: "#241410", accent: "#D6B477" },
  { name: "Caramel Champagne", hex: "#D6B477", shade: "#B89352", accent: "#38231E" },
];

const TOPPINGS = [
  { name: "24k Edible Gold Leaf", color: "#D6B477" },
  { name: "French Macarons", color: "#EBCBC6" },
  { name: "Dried Damask Rose Petals", color: "#9E2A43" },
  { name: "Crushed Iranian Pistachios", color: "#8FAF78" },
  { name: "Belgian Chocolate Shards", color: "#38231E" },
  { name: "Fresh Berries", color: "#7B1E32" },
];

const STEPS = [
  "Shape",
  "Size",
  "Flavour",
  "Frosting & Filling",
  "Colours & Toppings",
  "Custom Text",
  "Reference Image",
  "Dietary & Review",
];

export default function CustomCakePage() {
  const { addToCart, setIsCartOpen, saveCustomDesign } = useStore();
  const [step, setStep] = useState(0);

  const [shape, setShape] = useState<CustomCakeConfig["shape"]>("Tiered");
  const [size, setSize] = useState<CustomCakeConfig["size"]>("1 kg");
  const [flavour, setFlavour] = useState<CustomCakeConfig["flavour"]>("Chocolate");
  const [frosting, setFrosting] = useState(FROSTINGS[0]);
  const [filling, setFilling] = useState(FILLINGS[0]);
  const [colorTheme, setColorTheme] = useState(COLOR_THEMES[2]);
  const [toppings, setToppings] = useState<string[]>(["24k Edible Gold Leaf", "French Macarons"]);
  const [customText, setCustomText] = useState("Happy Celebration");
  const [dietary, setDietary] = useState<"Eggless" | "Regular">("Eggless");
  const [refName, setRefName] = useState<string>("");
  const [refPreview, setRefPreview] = useState<string>("");
  const [previewAngle, setPreviewAngle] = useState<number>(0);
  const [autoSpin, setAutoSpin] = useState<boolean>(false);

  useEffect(() => {
    if (!autoSpin) return;
    const id = setInterval(() => {
      setPreviewAngle((prev) => (prev >= 180 ? -180 : prev + 3));
    }, 45);
    return () => clearInterval(id);
  }, [autoSpin]);

  const estimatedPrice = useMemo(() => {
    const fl = FLAVOURS.find((f) => f.name === flavour)?.base || 750;
    const sz = SIZES.find((s) => s.label === size)?.mult || 1.85;
    const shapeAdd = shape === "Tiered" ? 450 : shape === "Heart" ? 150 : 0;
    const toppingsAdd = toppings.length * 80;
    return Math.round((fl * sz + shapeAdd + toppingsAdd) / 10) * 10;
  }, [flavour, size, shape, toppings]);

  const toggleTopping = (t: string) => {
    setToppings((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setRefName(file.name);
    const reader = new FileReader();
    reader.onload = () => setRefPreview(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const resetStudio = () => {
    setStep(0);
    setShape("Tiered");
    setSize("1 kg");
    setFlavour("Chocolate");
    setFrosting(FROSTINGS[0]);
    setFilling(FILLINGS[0]);
    setColorTheme(COLOR_THEMES[2]);
    setToppings(["24k Edible Gold Leaf", "French Macarons"]);
    setCustomText("Happy Celebration");
    setDietary("Eggless");
    setRefName("");
    setRefPreview("");
    setPreviewAngle(0);
    setAutoSpin(false);
  };

  const buildConfig = (): CustomCakeConfig => ({
    name: `Bespoke ${shape} ${flavour} Cake`,
    shape,
    size,
    flavour,
    frosting,
    filling,
    colorTheme: colorTheme.name,
    toppings,
    customText,
    dietary,
    referenceImageName: refName || undefined,
    referenceImagePreview: refPreview || undefined,
    estimatedPrice,
  });

  const activeFlavourSwatch = FLAVOURS.find((f) => f.name === flavour)?.swatch || "#38231E";

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Build Your Dream Cake"
        subtitle="8-step bespoke patisserie studio with live 360° preview & instant pricing."
        image="/images/cake-wedding-tiered.jpg"
        eyebrow="Bespoke Cake Atelier"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Full-Width Connected Progress Stepper */}
        <div className="mb-10 bg-white border border-[#D6B477]/40 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="relative">
            {/* Background & Active Progress Track */}
            <div className="hidden sm:block absolute top-4 left-[6%] right-[6%] h-1 bg-[#EBCBC6]/70 rounded-full">
              <div
                className="h-full bg-[#581C2B] rounded-full transition-all duration-300"
                style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 relative z-10">
              {STEPS.map((label, idx) => {
                const active = step === idx;
                const done = idx < step;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(idx)}
                    className="flex flex-col items-center text-center group"
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-all ${
                        active
                          ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B] ring-4 ring-[#D6B477]/35"
                          : done
                          ? "bg-[#D6B477] text-[#38231E] border-[#D6B477]"
                          : "bg-[#FFF8EF] text-[#38231E]/60 border-[#D6B477]/50 group-hover:border-[#581C2B]"
                      }`}
                    >
                      {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </span>
                    <span
                      className={`mt-2 text-[11px] leading-tight ${
                        active
                          ? "font-semibold text-[#581C2B]"
                          : done
                          ? "font-medium text-[#38231E]"
                          : "text-[#38231E]/55"
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive 360° Live Cake Studio Preview */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-gradient-to-b from-[#F9EFE2] to-white border border-[#D6B477]/50 rounded-3xl p-6 sm:p-7 shadow-sm flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> Live Atelier Preview
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#581C2B] text-[#FFF8EF] text-[10px] uppercase tracking-wider">
                  {dietary}
                </span>
              </div>

              {/* 3D Turntable Cake Stage */}
              <div
                className="relative h-64 rounded-2xl bg-[#38231E] border border-[#D6B477]/40 flex flex-col items-center justify-center overflow-hidden"
                style={{ perspective: "900px" }}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(214,180,119,0.22),transparent_70%)]" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#38231E]/85 border border-[#D6B477]/40 text-[10px] font-mono text-[#D6B477] z-20">
                  {previewAngle}°
                </span>

                <motion.div
                  animate={{ scale: size === "0.5 kg" ? 0.88 : size === "3 kg" ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="relative z-10 flex flex-col items-center justify-center"
                >
                  <div
                    className="flex flex-col items-center justify-center"
                    style={{
                      transform: `rotateY(${previewAngle}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                  {/* Toppings Garnish Crown */}
                  <div className="flex items-center justify-center gap-1.5 -mb-1.5 z-20">
                    {toppings.slice(0, 4).map((t) => {
                      const info = TOPPINGS.find((x) => x.name === t);
                      return (
                        <span
                          key={t}
                          title={t}
                          className="w-4 h-4 rounded-full border border-white/70 shadow-sm"
                          style={{ backgroundColor: info?.color || "#D6B477" }}
                        />
                      );
                    })}
                  </div>

                  {/* Top Tier if Tiered */}
                  {shape === "Tiered" && (
                    <div
                      className="w-28 h-14 rounded-t-2xl border-2 relative -mb-1 z-10 shadow-md overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${colorTheme.hex}, ${colorTheme.shade})`,
                        borderColor: colorTheme.accent,
                      }}
                    >
                      <div
                        className="w-full h-2.5 opacity-80"
                        style={{ backgroundColor: activeFlavourSwatch }}
                      />
                    </div>
                  )}

                  {/* Main Cake Body */}
                  <div
                    className={`w-48 h-28 border-2 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden ${
                      shape === "Round" || shape === "Tiered"
                        ? "rounded-t-3xl rounded-b-lg"
                        : shape === "Square"
                        ? "rounded-md"
                        : "rounded-t-[48px] rounded-b-[48px]"
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${colorTheme.hex}, ${colorTheme.shade})`,
                      borderColor: colorTheme.accent,
                    }}
                  >
                    {/* Sponge / Filling Band */}
                    <div
                      className="w-full h-2.5 opacity-85 mb-2"
                      style={{ backgroundColor: activeFlavourSwatch }}
                    />
                    {customText && (
                      <div className="px-3 py-1 rounded-full bg-[#38231E]/80 border border-[#D6B477]/70 max-w-[85%]">
                        <p className="font-serif italic text-[11px] text-[#D6B477] truncate text-center">
                          {customText}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Champagne Gold Cake Stand */}
                  <div className="w-56 h-3 bg-gradient-to-r from-[#B87945] via-[#D6B477] to-[#B87945] rounded-full mt-1 shadow-lg" />
                  <div className="w-16 h-5 bg-gradient-to-b from-[#D6B477] to-[#B87945] rounded-b-xl" />
                  </div>
                </motion.div>
              </div>

              {/* 360° Turntable Slider + Auto-Spin */}
              <div className="mt-3 flex items-center gap-2.5 bg-white px-3.5 py-2 rounded-full border border-[#D6B477]/45">
                <button
                  type="button"
                  onClick={() => setAutoSpin((s) => !s)}
                  className="text-[#581C2B] hover:text-[#B87945] flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold shrink-0"
                >
                  {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {autoSpin ? "Pause" : "Spin"}
                </button>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={previewAngle}
                  onChange={(e) => {
                    setAutoSpin(false);
                    setPreviewAngle(Number(e.target.value));
                  }}
                  aria-label="Rotate custom cake 360 degrees"
                  className="flex-1 accent-[#581C2B] h-1.5 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => {
                    setAutoSpin(false);
                    setPreviewAngle(0);
                  }}
                  className="text-[10px] text-[#B87945] flex items-center gap-1 shrink-0"
                >
                  <RotateCw className="w-3 h-3" /> Reset
                </button>
              </div>

              {/* Live Summary */}
              <div className="mt-5 pt-4 border-t border-[#D6B477]/30 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#38231E]/65">Shape &amp; Weight</span>
                  <strong className="text-[#38231E]">{shape} • {size}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#38231E]/65">Sponge &amp; Frosting</span>
                  <strong className="text-[#38231E]">{flavour} • {frosting.split(" ")[0]}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#38231E]/65">Filling &amp; Toppings</span>
                  <strong className="text-[#38231E]">{filling.split(" ")[0]} • {toppings.length} garnishes</strong>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-[#D6B477]/30">
                  <span className="font-serif text-base font-semibold">Estimated Total</span>
                  <span className="font-serif text-2xl font-semibold text-[#581C2B]">
                    ₹{estimatedPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Animated Step Studio */}
          <div className="lg:col-span-7 bg-white border border-[#D6B477]/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {step === 0 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 1 of 8</p>
                    <h2 className="font-serif text-3xl font-light mt-1 mb-5">Select Cake Silhouette</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {SHAPES.map((s) => (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => setShape(s.name)}
                          className={`p-5 rounded-2xl border text-left transition-all ${
                            shape === s.name
                              ? "border-[#581C2B] bg-[#581C2B] text-[#FFF8EF] shadow-md"
                              : "border-[#D6B477]/40 hover:border-[#581C2B] bg-[#FFF8EF]/50"
                          }`}
                        >
                          <p className="font-serif text-2xl font-semibold">{s.name}</p>
                          <p className={`text-xs mt-1 ${shape === s.name ? "text-[#EBCBC6]" : "text-[#38231E]/65"}`}>
                            {s.note}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 2 of 8</p>
                    <h2 className="font-serif text-3xl font-light mt-1 mb-5">Select Weight &amp; Servings</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SIZES.map((s) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => setSize(s.label)}
                          className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                            size === s.label
                              ? "border-[#581C2B] bg-[#581C2B] text-[#FFF8EF] shadow-md"
                              : "border-[#D6B477]/40 hover:border-[#581C2B]"
                          }`}
                        >
                          <span className="font-serif text-xl font-semibold">{s.label}</span>
                          <span className="text-xs opacity-80">{s.serves}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 3 of 8</p>
                    <h2 className="font-serif text-3xl font-light mt-1 mb-5">Choose Sponge Flavour</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {FLAVOURS.map((f) => (
                        <button
                          key={f.name}
                          type="button"
                          onClick={() => setFlavour(f.name)}
                          className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                            flavour === f.name
                              ? "border-[#581C2B] bg-[#581C2B] text-[#FFF8EF] shadow-md"
                              : "border-[#D6B477]/40 hover:border-[#581C2B]"
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-[#D6B477]/70 shrink-0"
                            style={{ backgroundColor: f.swatch }}
                          />
                          <div>
                            <p className="font-medium text-sm leading-tight">{f.name}</p>
                            <p className="text-[10px] opacity-75">₹{f.base.toLocaleString("en-IN")}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 4 of 8</p>
                      <h2 className="font-serif text-3xl font-light mt-1 mb-4">Frosting &amp; Filling</h2>
                      <p className="text-xs uppercase tracking-wider text-[#581C2B] font-semibold mb-2">Exterior Frosting</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {FROSTINGS.map((fr) => (
                          <button
                            key={fr}
                            type="button"
                            onClick={() => setFrosting(fr)}
                            className={`p-3.5 rounded-xl border text-xs text-left transition-colors ${
                              frosting === fr ? "border-[#581C2B] bg-[#581C2B] text-[#FFF8EF]" : "border-[#D6B477]/40"
                            }`}
                          >
                            {fr}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#581C2B] font-semibold mb-2">Interior Layer Filling</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {FILLINGS.map((fi) => (
                          <button
                            key={fi}
                            type="button"
                            onClick={() => setFilling(fi)}
                            className={`p-3.5 rounded-xl border text-xs text-left transition-colors ${
                              filling === fi ? "border-[#38231E] bg-[#38231E] text-[#FFF8EF]" : "border-[#D6B477]/40"
                            }`}
                          >
                            {fi}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 5 of 8</p>
                      <h2 className="font-serif text-3xl font-light mt-1 mb-4">Palette &amp; Toppings</h2>
                      <p className="text-xs uppercase tracking-wider text-[#581C2B] font-semibold mb-2">Icing Colour Theme</p>
                      <div className="flex flex-wrap gap-2.5">
                        {COLOR_THEMES.map((c) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => setColorTheme(c)}
                            className={`px-3.5 py-2 rounded-full border flex items-center gap-2 text-xs transition-all ${
                              colorTheme.name === c.name
                                ? "border-[#581C2B] bg-[#F9EFE2] ring-1 ring-[#581C2B] font-medium"
                                : "border-[#D6B477]/40"
                            }`}
                          >
                            <span className="w-4 h-4 rounded-full border border-[#38231E]/30" style={{ backgroundColor: c.hex }} />
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#581C2B] font-semibold mb-2">
                        Artisanal Toppings (+₹80 each)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {TOPPINGS.map((t) => {
                          const active = toppings.includes(t.name);
                          return (
                            <button
                              key={t.name}
                              type="button"
                              onClick={() => toggleTopping(t.name)}
                              className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${
                                active ? "border-[#581C2B] bg-[#581C2B]/10 font-medium" : "border-[#D6B477]/40"
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color }} />
                                {t.name}
                              </span>
                              {active && <Check className="w-4 h-4 text-[#581C2B]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 6 of 8</p>
                    <h2 className="font-serif text-3xl font-light mt-1 mb-2">Custom Cake Inscription</h2>
                    <p className="text-xs text-[#38231E]/70 mb-5">
                      Hand-piped on a Belgian chocolate plaque in edible gold calligraphy.
                    </p>
                    <input
                      type="text"
                      maxLength={45}
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="Enter message (e.g., Happy 25th Anniversary)"
                      className="w-full border border-[#D6B477]/50 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#581C2B]"
                    />
                  </div>
                )}

                {step === 6 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 7 of 8</p>
                    <h2 className="font-serif text-3xl font-light mt-1 mb-2">Upload Inspiration Reference</h2>
                    <p className="text-xs text-[#38231E]/70 mb-5">
                      Optional: Upload a sketch, floral motif, or invitation card for our pastry chefs.
                    </p>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#D6B477] rounded-2xl p-8 cursor-pointer hover:bg-[#F9EFE2]/50 transition-colors">
                      <Upload className="w-8 h-8 text-[#B87945] mb-2" />
                      <span className="text-xs font-medium">{refName || "Click to upload reference image (JPG, PNG)"}</span>
                      <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                    </label>
                    {refPreview && (
                      <img src={refPreview} alt="Reference preview" className="mt-4 h-36 object-cover rounded-xl border" />
                    )}
                  </div>
                )}

                {step === 7 && (
                  <div className="space-y-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold">Step 8 of 8</p>
                      <h2 className="font-serif text-3xl font-light mt-1">Dietary &amp; Finalize</h2>
                    </div>
                    <div className="flex gap-3">
                      {(["Eggless", "Regular"] as const).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDietary(d)}
                          className={`px-6 py-3 rounded-full border text-xs uppercase tracking-wider font-semibold ${
                            dietary === d ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]" : "border-[#D6B477]/40"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F9EFE2] border border-[#D6B477]/35 text-xs space-y-1.5">
                      <p className="font-semibold text-[#581C2B] uppercase tracking-wider">Ready to Bake Fresh</p>
                      <p>
                        Your bespoke {size} {shape} {flavour} cake will be handcrafted with {frosting} and {filling}.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => saveCustomDesign(buildConfig())}
                        className="px-6 py-3.5 rounded-full border border-[#38231E] text-[#38231E] text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-[#F9EFE2]"
                      >
                        <Heart className="w-4 h-4" /> Save Design
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const cfg = buildConfig();
                          addToCart({
                            productId: `custom-${Date.now()}`,
                            name: cfg.name || "Bespoke Custom Cake",
                            image: "/images/cake-wedding-tiered.jpg",
                            variantLabel: `${cfg.shape} • ${cfg.size}`,
                            price: cfg.estimatedPrice,
                            quantity: 1,
                            dietary: cfg.dietary,
                            customNote: cfg.customText,
                            isCustomCake: true,
                            customSpecs: cfg,
                          });
                          setIsCartOpen(true);
                          resetStudio();
                        }}
                        className="flex-1 py-3.5 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4" /> Add Custom Cake — ₹{estimatedPrice.toLocaleString("en-IN")}
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Step Navigation */}
            <div className="flex justify-between pt-8 mt-8 border-t border-[#D6B477]/25">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="px-5 py-2.5 rounded-full border border-[#D6B477]/60 text-xs uppercase tracking-wider disabled:opacity-40 flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              {step < STEPS.length - 1 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                  className="px-7 py-2.5 rounded-full bg-[#38231E] hover:bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  Next Step <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
