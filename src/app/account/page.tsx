"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Bell,
  CakeSlice,
  Crown,
  LogOut,
  MapPin,
  Package,
  Plus,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { COUPONS } from "@/data/collections";
import { PageBanner } from "@/components/PageBanner";

type Tab = "profile" | "orders" | "addresses" | "designs" | "reminders" | "coupons";

const STATUS_LABELS = [
  "Order Placed",
  "Confirmed",
  "Baking",
  "Decorating",
  "Out for Delivery",
  "Delivered",
];

export default function AccountPage() {
  const {
    isAuthenticated,
    user,
    loginDemo,
    logoutDemo,
    orders,
    savedDesigns,
    removeSavedDesign,
    addAddress,
    removeAddress,
    addReminder,
    removeReminder,
    showToast,
  } = useStore();

  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot">("login");
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("aarav.mehta@example.in");
  const [tab, setTab] = useState<Tab>("profile");

  const [newCity, setNewCity] = useState("Mumbai");
  const [newLine, setNewLine] = useState("");
  const [remTitle, setRemTitle] = useState("");
  const [remDate, setRemDate] = useState("2027-03-10");

  if (!isAuthenticated) {
    return (
      <div className="bg-[#FFF8EF]">
        <PageBanner
          title="Patron Atelier Access"
          subtitle="Sign in to view your orders, saved custom cake designs, addresses & loyalty rewards."
          image="/images/fusion-rasmalai-cake.jpg"
          eyebrow="Frontend Demo Account"
        />
        <div className="max-w-md mx-auto px-4 py-14">
          <div className="bg-white border border-[#D6B477]/45 rounded-3xl p-8 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#B87945] font-semibold text-center">
              Frontend Demo Account
            </p>
            <h2 className="font-serif text-3xl font-light text-center text-[#38231E] mt-2">
              {authMode === "login" ? "Welcome Back" : authMode === "signup" ? "Join the Atelier" : "Reset Password"}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (authMode === "forgot") {
                  showToast("Password reset link simulated (Demo)");
                  setAuthMode("login");
                  return;
                }
                loginDemo(nameInput || undefined, emailInput || undefined);
              }}
              className="mt-6 space-y-4"
            >
              {authMode === "signup" && (
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Full Name"
                  className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#581C2B]"
                />
              )}
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Email address"
                className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#581C2B]"
              />
              {authMode !== "forgot" && (
                <input
                  type="password"
                  defaultValue="demo1234"
                  placeholder="Password"
                  className="w-full border border-[#D6B477]/45 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#581C2B]"
                />
              )}
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#581C2B] hover:bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                {authMode === "login" ? "Sign In (Demo)" : authMode === "signup" ? "Create Demo Account" : "Send Reset Link"}
              </button>
            </form>

            <div className="mt-5 flex justify-between text-xs text-[#581C2B]">
              <button type="button" onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")} className="underline">
                {authMode === "login" ? "Create account" : "Back to Sign in"}
              </button>
              <button type="button" onClick={() => setAuthMode("forgot")} className="underline">
                Forgot password?
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFF8EF]">
      <PageBanner
        title={`Namaste, ${user.name}`}
        subtitle={`${user.tier} • ${user.points.toLocaleString("en-IN")} Atelier Points (Demo Account)`}
        image="/images/fusion-rasmalai-cake.jpg"
        eyebrow="Patron Atelier Account"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D6B477]/30 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#581C2B] text-[#D6B477] flex items-center justify-center font-serif text-xl font-semibold">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#38231E]">{user.email}</p>
              <p className="text-xs text-[#B87945]">{user.tier}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              href="/rewards"
              className="px-5 py-2.5 rounded-full border border-[#D6B477] bg-[#F9EFE2] hover:bg-[#D6B477] hover:text-[#38231E] text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Award className="w-4 h-4 text-[#B87945]" /> Loyalty Rewards
            </Link>
            <button
              type="button"
              onClick={logoutDemo}
              className="px-5 py-2.5 rounded-full border border-[#38231E]/30 text-xs uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#F9EFE2] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-3 space-y-2">
            {[
              { id: "profile", label: "My Profile", icon: User },
              { id: "orders", label: `My Orders (${orders.length})`, icon: Package },
              { id: "addresses", label: "Saved Addresses", icon: MapPin },
              { id: "designs", label: `Saved Designs (${savedDesigns.length})`, icon: CakeSlice },
              { id: "reminders", label: "Celebration Reminders", icon: Bell },
              { id: "coupons", label: "Available Coupons", icon: Award },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id as Tab)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs uppercase tracking-wider text-left border transition-all ${
                    tab === item.id
                      ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B] shadow-sm font-medium"
                      : "bg-white text-[#38231E] border-[#D6B477]/35 hover:bg-[#F9EFE2]"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${tab === item.id ? "text-[#D6B477]" : "text-[#B87945]"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          <div className="lg:col-span-9 bg-white border border-[#D6B477]/45 rounded-3xl p-6 sm:p-8 shadow-sm">
            {tab === "profile" && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#581C2B] to-[#38231E] text-[#FFF8EF] rounded-2xl p-6 border border-[#D6B477]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#D6B477] flex items-center gap-1.5">
                      <Crown className="w-3.5 h-3.5" /> Atelier Membership Card
                    </p>
                    <h2 className="font-serif text-3xl font-light mt-1">{user.tier}</h2>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-[10px] uppercase tracking-widest text-[#EBCBC6]">Points Balance</p>
                    <p className="font-serif text-3xl font-semibold text-[#D6B477]">
                      {user.points.toLocaleString("en-IN")} pts
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-2xl bg-[#F9EFE2]/70 border border-[#D6B477]/30">
                    <p className="text-[11px] uppercase tracking-wider text-[#B87945]">Patron Name</p>
                    <p className="font-semibold mt-1">{user.name}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F9EFE2]/70 border border-[#D6B477]/30">
                    <p className="text-[11px] uppercase tracking-wider text-[#B87945]">Email</p>
                    <p className="font-semibold mt-1">{user.email}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F9EFE2]/70 border border-[#D6B477]/30">
                    <p className="text-[11px] uppercase tracking-wider text-[#B87945]">Phone</p>
                    <p className="font-semibold mt-1">{user.phone}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F9EFE2]/70 border border-[#D6B477]/30">
                    <p className="text-[11px] uppercase tracking-wider text-[#B87945]">Active Orders</p>
                    <p className="font-semibold mt-1">{orders.length} order(s)</p>
                  </div>
                </div>
              </div>
            )}

            {tab === "orders" && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold">Order History</h2>
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="p-5 rounded-2xl border border-[#D6B477]/35 bg-[#FFF8EF]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      {o.items[0]?.image && (
                        <img
                          src={o.items[0].image}
                          alt={o.items[0].name}
                          className="w-16 h-16 rounded-xl object-cover border border-[#D6B477]/40 shrink-0"
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-[#581C2B]">{o.id}</p>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#F9EFE2] border border-[#D6B477]/40 text-[10px] uppercase tracking-wider text-[#38231E]">
                            {STATUS_LABELS[o.statusStep] || "Processing"}
                          </span>
                        </div>
                        <p className="text-xs text-[#38231E]/70 mt-0.5">
                          {o.date} • {o.items.length} item(s)
                        </p>
                        <p className="text-xs text-[#38231E]/65 mt-0.5">{o.deliveryAddress}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-xl font-semibold text-[#581C2B]">
                        ₹{o.total.toLocaleString("en-IN")}
                      </span>
                      <Link
                        href="/track-order"
                        className="px-5 py-2.5 rounded-full bg-[#38231E] hover:bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider transition-colors"
                      >
                        Track
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "addresses" && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl font-semibold">Saved Delivery Addresses</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {user.addresses.map((a) => (
                    <div key={a.id} className="p-4 rounded-2xl border border-[#D6B477]/40 bg-[#FFF8EF]/40 flex justify-between items-start">
                      <div className="text-xs space-y-1">
                        <p className="font-semibold text-sm text-[#581C2B]">{a.label}</p>
                        <p>{a.line1}</p>
                        <p>{a.city} — {a.pincode}</p>
                      </div>
                      <button type="button" onClick={() => removeAddress(a.id)} className="text-[#38231E]/40 hover:text-[#581C2B]">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newLine.trim()) return;
                    addAddress({ label: `${newCity} Address`, recipient: user.name, phone: user.phone, line1: newLine, city: newCity, pincode: "400050" });
                    setNewLine("");
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 pt-4 border-t border-[#D6B477]/20"
                >
                  <input value={newLine} onChange={(e) => setNewLine(e.target.value)} placeholder="Add new street address..." className="flex-1 border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-xs" />
                  <input value={newCity} onChange={(e) => setNewCity(e.target.value)} placeholder="City" className="w-full sm:w-32 border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-xs" />
                  <button type="submit" className="px-5 py-2.5 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider flex items-center justify-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </form>
              </div>
            )}

            {tab === "designs" && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold">Saved Custom Cake Designs</h2>
                {savedDesigns.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-[#F9EFE2]/60 text-center">
                    <p className="text-sm text-[#38231E]/75">No saved designs yet. Craft one in our Custom Cake Studio!</p>
                    <Link href="/custom-cake" className="inline-block mt-4 px-6 py-2.5 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider">
                      Open Cake Builder
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {savedDesigns.map((d) => (
                      <div key={d.id} className="p-4 rounded-2xl border border-[#D6B477]/40 bg-[#FFF8EF]/50 flex justify-between items-start">
                        <div className="text-xs space-y-1">
                          <p className="font-serif text-lg font-semibold text-[#581C2B]">{d.name}</p>
                          <p>{d.shape} • {d.size} • {d.flavour} ({d.dietary})</p>
                          <p className="font-semibold">Est. ₹{d.estimatedPrice.toLocaleString("en-IN")}</p>
                        </div>
                        {d.id && (
                          <button type="button" onClick={() => removeSavedDesign(d.id!)} className="text-[#38231E]/40 hover:text-[#581C2B]">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "reminders" && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl font-semibold">Celebration Reminders</h2>
                <div className="space-y-2.5">
                  {user.reminders.map((r) => (
                    <div key={r.id} className="p-4 rounded-2xl bg-[#F9EFE2]/70 border border-[#D6B477]/30 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-semibold text-sm">{r.title}</p>
                        <p className="text-[#B87945]">{r.occasion} • {r.date}</p>
                      </div>
                      <button type="button" onClick={() => removeReminder(r.id)} className="text-[#581C2B]">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!remTitle.trim()) return;
                    addReminder({ title: remTitle, person: remTitle, date: remDate, occasion: "Birthday" });
                    setRemTitle("");
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 pt-4 border-t border-[#D6B477]/20"
                >
                  <input value={remTitle} onChange={(e) => setRemTitle(e.target.value)} placeholder="e.g. Sister's Birthday" className="flex-1 border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-xs" />
                  <input type="date" value={remDate} onChange={(e) => setRemDate(e.target.value)} className="border border-[#D6B477]/45 rounded-xl px-4 py-2.5 text-xs" />
                  <button type="submit" className="px-5 py-2.5 rounded-full bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider">
                    Save Reminder
                  </button>
                </form>
              </div>
            )}

            {tab === "coupons" && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold">Available Atelier Coupons</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {COUPONS.map((c) => (
                    <div key={c.code} className="p-5 rounded-2xl border border-dashed border-[#581C2B] bg-[#F9EFE2]/70">
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#B87945] font-semibold mb-1">
                        <Sparkles className="w-3 h-3" /> Active Code
                      </span>
                      <p className="font-mono text-lg font-bold text-[#581C2B]">{c.code}</p>
                      <p className="text-xs text-[#38231E]/80 mt-1">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
