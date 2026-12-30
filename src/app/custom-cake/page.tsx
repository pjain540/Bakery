"use client";

import React, { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Heart, ShoppingBag, Upload } from "lucide-react";
import { CustomCakeConfig } from "@/types";
import { useStore } from "@/context/StoreContext";
import { PageBanner } from "@/components/PageBanner";

const SHAPES: CustomCakeConfig["shape"][] = ["Round", "Square", "Heart", "Tiered"];
const SIZES: { label: CustomCakeConfig["size"]; mult: number; serves: string }[] = [
  { label: "0.5 kg", mult: 1, serves: "4–6 guests" },
  { label: "1 kg", mult: 1.85, serves: "8–12 guests" },
  { label: "1.5 kg", mult: 2.65, serves: "14–18 guests" },
  { label: "2 kg", mult: 3.4, serves: "20–24 guests" },
  { label: "3 kg", mult: 4.9, serves: "32–36 guests" },
];
const FLAVOURS: { name: CustomCakeConfig["flavour"]; base: number }[] = [
  { name: "Chocolate", base: 2200 },
  { name: "Vanilla", base: 1950 },
  { name: "Red Velvet", base: 2150 },
  { name: "Butterscotch", base: 2050 },
  { name: "Black Forest", base: 2100 },
  { name: "Rasmalai", base: 2450 },
  { name: "Gulab Jamun", base: 2550 },
  { name: "Biscoff", base: 2400 },
  { name: "Pineapple", base: 1900 },
];
const FROSTINGS = ["Belgian Dark Ganache", "Swiss Meringue Buttercream", "Whipped Mascarpone", "Saffron Cardamom Cream"];
const FILLINGS = ["Hazelnut Praline Crunch", "Raspberry Rose Confit", "Salted Caramel", "Roasted Pistachio Cream", "Fresh Mango Compote"];
const COLOR_THEMES = [
  { name: "Warm Ivory & Gold", hex: "#FFF8EF", accent: "#D6B477" },
  { name: "Deep Burgundy Velvet", hex: "#581C2B", accent: "#D6B477" },
  { name: "Rose Blush", hex: "#EBCBC6", accent: "#B87945" },
  { name: "Dark Chocolate Noir", hex: "#38231E", accent: "#D6B477" },
  { name: "Caramel Champagne", hex: "#D6B477", accent: "#38231E" },
];
const TOPPINGS = [
  "24k Edible Gold Leaf",
  "French Macarons",
  "Dried Damask Rose Petals",
  "Crushed Iranian Pistachios",
  "Belgian Chocolate Shards",
  "Fresh Berries",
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

  const [shape, setShape] = useState<CustomCakeConfig["shape"]>("Round");
  const [size, setSize] = useState<CustomCakeConfig["size"]>("1 kg");
  const [flavour, setFlavour] = useState<CustomCakeConfig["flavour"]>("Chocolate");
  const [frosting, setFrosting] = useState(FROSTINGS[0]);
  const [filling, setFilling] = useState(FILLINGS[0]);
  const [colorTheme, setColorTheme] = useState(COLOR_THEMES[0]);
  const [toppings, setToppings] = useState<string[]>(["24k Edible Gold Leaf", "French Macarons"]);
  const [customText, setCustomText] = useState("Happy Celebration");
  const [dietary, setDietary] = useState<"Eggless" | "Regular">("Eggless");
  const [refName, setRefName] = useState<string>("");
  const [refPreview, setRefPreview] = useState<string>("");

  const estimatedPrice = useMemo(() => {
    const fl = FLAVOURS.find((f) => f.name === flavour)?.base || 2200;
    const sz = SIZES.find((s) => s.label === size)?.mult || 1.85;
    const shapeAdd = shape === "Tiered" ? 1200 : shape === "Heart" ? 350 : 0;
    const toppingsAdd = toppings.length * 180;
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

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title="Build Your Dream Cake"
        subtitle="8-step bespoke patisserie studio with live preview & instant pricing."
        image="/images/cake-wedding-tiered.jpg"
        eyebrow="Bespoke Cake Atelier"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Stepper */}
      <div className="flex overflow-x-auto gap-2 pb-4 mb-8">
        {STEPS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(idx)}
            className={`px-3.5 py-2 text-xs whitespace-nowrap border transition-colors ${
              step === idx
                ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]"
                : idx < step
                ? "bg-[#F9EFE2] text-[#581C2B] border-[#D6B477]"
                : "bg-white text-[#38231E]/60 border-[#D6B477]/30"
            }`}
          >
            {idx + 1}. {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Live Visual Cake Preview */}
        <div className="lg:col-span-5">
          <div className="bg-[#F9EFE2] border border-[#D6B477]/40 p-8 sticky top-28">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B87945] font-semibold text-center mb-6">
              Live Atelier Preview
            </p>

            {/* Layered Dynamic Cake Illustration */}
            <div className="relative h-64 flex flex-col items-center justify-center">
              {/* Top Tier if Tiered */}
              {shape === "Tiered" && (
                <div
                  className="w-28 h-14 rounded-t-lg border-2 shadow-md flex items-center justify-center relative -mb-1 z-10 transition-all duration-500"
                  style={{ backgroundColor: colorTheme.hex, borderColor: colorTheme.accent }}
                >
                  <div className="absolute -top-2 flex gap-1">
                    {toppings.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="w-3 h-3 rounded-full border border-[#38231E]/20"
                        style={{ backgroundColor: colorTheme.accent }}
                        title={t}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Main Cake Body */}
              <div
                className={`w-48 h-28 border-2 shadow-xl flex flex-col items-center justify-center relative transition-all duration-500 ${
                  shape === "Round" || shape === "Tiered"
                    ? "rounded-t-2xl rounded-b-md"
                    : shape === "Square"
                    ? "rounded-none"
                    : "rounded-t-[40px] rounded-b-[40px]"
                }`}
                style={{ backgroundColor: colorTheme.hex, borderColor: colorTheme.accent }}
              >
                {/* Filling ribbon */}
                <div
                  className="w-full h-2 opacity-60 my-1"
                  style={{ backgroundColor: colorTheme.accent }}
                />
                {customText && (
                  <p
                    className="font-serif italic text-xs px-3 text-center truncate max-w-full"
                    style={{
                      color: colorTheme.hex === "#581C2B" || colorTheme.hex === "#38231E" ? "#FFF8EF" : "#581C2B",
                    }}
                  >
                    {customText}
                  </p>
                )}
              </div>

              {/* Pedestal */}
              <div className="w-60 h-3 bg-[#D6B477] rounded-full mt-1 shadow" />
              <div className="w-16 h-6 bg-[#B87945]/80 rounded-b-lg" />
            </div>

            {/* Live Summary */}
            <div className="mt-6 pt-5 border-t border-[#D6B477]/30 space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-[#38231E]/70">Shape &amp; Size:</span><strong>{shape} • {size}</strong></div>
              <div className="flex justify-between"><span className="text-[#38231E]/70">Sponge:</span><strong>{flavour} ({dietary})</strong></div>
              <div className="flex justify-between"><span className="text-[#38231E]/70">Frosting:</span><strong>{frosting}</strong></div>
              <div className="flex justify-between"><span className="text-[#38231E]/70">Filling:</span><strong>{filling}</strong></div>
              <div className="flex justify-between"><span className="text-[#38231E]/70">Toppings:</span><strong>{toppings.length} selected</strong></div>
              <div className="flex justify-between pt-3 border-t border-[#D6B477]/30 text-base font-serif font-semibold">
                <span>Estimated Total</span>
                <span className="text-[#581C2B] text-xl">₹{estimatedPrice.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Step Controls */}
        <div className="lg:col-span-7 bg-white border border-[#D6B477]/30 p-6 sm:p-8 flex flex-col justify-between min-h-[420px]">
          <div>
            {step === 0 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-4">Step 1: Select Cake Silhouette</h2>
                <div className="grid grid-cols-2 gap-4">
                  {SHAPES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShape(s)}
                      className={`p-5 border text-left transition-all ${
                        shape === s ? "border-[#581C2B] bg-[#581C2B]/5" : "border-[#D6B477]/40 hover:border-[#581C2B]"
                      }`}
                    >
                      <p className="font-serif text-xl font-semibold">{s}</p>
                      <p className="text-xs text-[#38231E]/65 mt-1">
                        {s === "Tiered" ? "Grand multi-tier celebration (+₹1,200)" : "Hand-finished artisanal silhouette"}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-4">Step 2: Select Weight &amp; Servings</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SIZES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSize(s.label)}
                      className={`p-4 border flex items-center justify-between ${
                        size === s.label ? "border-[#581C2B] bg-[#581C2B] text-[#FFF8EF]" : "border-[#D6B477]/40"
                      }`}
                    >
                      <span className="font-serif text-lg font-semibold">{s.label}</span>
                      <span className="text-xs opacity-80">{s.serves}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-4">Step 3: Choose Sponge Flavour</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {FLAVOURS.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => setFlavour(f.name)}
                      className={`p-3.5 border text-left ${
                        flavour === f.name ? "border-[#581C2B] bg-[#581C2B] text-[#FFF8EF]" : "border-[#D6B477]/40"
                      }`}
                    >
                      <p className="font-medium text-sm">{f.name}</p>
                      <p className="text-[11px] opacity-75">From ₹{f.base.toLocaleString("en-IN")}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold mb-3">Step 4: Frosting &amp; Filling</h2>
                  <p className="text-xs uppercase tracking-wider text-[#B87945] mb-2">Exterior Frosting</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FROSTINGS.map((fr) => (
                      <button
                        key={fr}
                        type="button"
                        onClick={() => setFrosting(fr)}
                        className={`p-3 border text-xs text-left ${
                          frosting === fr ? "border-[#581C2B] bg-[#581C2B] text-[#FFF8EF]" : "border-[#D6B477]/40"
                        }`}
                      >
                        {fr}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#B87945] mb-2">Interior Layer Filling</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FILLINGS.map((fi) => (
                      <button
                        key={fi}
                        type="button"
                        onClick={() => setFilling(fi)}
                        className={`p-3 border text-xs text-left ${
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
                  <h2 className="font-serif text-2xl font-semibold mb-3">Step 5: Palette &amp; Toppings</h2>
                  <p className="text-xs uppercase tracking-wider text-[#B87945] mb-2">Icing Colour Theme</p>
                  <div className="flex flex-wrap gap-3">
                    {COLOR_THEMES.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColorTheme(c)}
                        className={`px-3 py-2 border flex items-center gap-2 text-xs ${
                          colorTheme.name === c.name ? "border-[#581C2B] ring-1 ring-[#581C2B]" : "border-[#D6B477]/40"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full border border-[#38231E]/30" style={{ backgroundColor: c.hex }} />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#B87945] mb-2">Artisanal Toppings (+₹180 each)</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {TOPPINGS.map((t) => {
                      const active = toppings.includes(t);
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleTopping(t)}
                          className={`p-3 border text-xs flex items-center justify-between ${
                            active ? "border-[#581C2B] bg-[#581C2B]/10 font-medium" : "border-[#D6B477]/40"
                          }`}
                        >
                          <span>{t}</span>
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
                <h2 className="font-serif text-2xl font-semibold mb-3">Step 6: Custom Cake Inscription</h2>
                <p className="text-xs text-[#38231E]/70 mb-4">
                  Hand-piped on a Belgian chocolate plaque or directly onto the buttercream.
                </p>
                <input
                  type="text"
                  maxLength={45}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter message (e.g., Happy 25th Anniversary)"
                  className="w-full border border-[#D6B477]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#581C2B]"
                />
              </div>
            )}

            {step === 6 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold mb-3">Step 7: Upload Inspiration Reference</h2>
                <p className="text-xs text-[#38231E]/70 mb-4">
                  Optional: Upload a sketch, moodboard, or invitation motif for our pastry chefs.
                </p>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#D6B477] p-8 cursor-pointer hover:bg-[#F9EFE2]/50 transition-colors">
                  <Upload className="w-8 h-8 text-[#B87945] mb-2" />
                  <span className="text-xs font-medium">{refName || "Click to upload reference image (JPG, PNG)"}</span>
                  <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
                </label>
                {refPreview && (
                  <img src={refPreview} alt="Reference preview" className="mt-4 h-36 object-cover rounded-sm border" />
                )}
              </div>
            )}

            {step === 7 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl font-semibold">Step 8: Dietary &amp; Finalize</h2>
                <div className="flex gap-3">
                  {(["Eggless", "Regular"] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDietary(d)}
                      className={`px-6 py-3 border text-xs uppercase tracking-wider font-medium ${
                        dietary === d ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]" : "border-[#D6B477]/40"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                <div className="p-4 bg-[#F9EFE2] border border-[#D6B477]/30 text-xs space-y-1.5">
                  <p className="font-semibold text-[#581C2B] uppercase tracking-wider">Ready to Bake</p>
                  <p>Your bespoke {size} {shape} {flavour} cake will be handcrafted fresh with {frosting} and {filling}.</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => saveCustomDesign(buildConfig())}
                    className="px-6 py-3.5 border border-[#38231E] text-[#38231E] text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-[#F9EFE2]"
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
                    }}
                    className="flex-1 py-3.5 bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add Custom Cake to Bag — ₹{estimatedPrice.toLocaleString("en-IN")}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Nav Buttons */}
          <div className="flex justify-between pt-8 mt-8 border-t border-[#D6B477]/20">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-5 py-2.5 border border-[#D6B477]/50 text-xs uppercase tracking-wider disabled:opacity-40 flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            {step < STEPS.length - 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                className="px-6 py-2.5 bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-wider flex items-center gap-1.5"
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
