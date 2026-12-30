"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, Bell, CakeSlice, LogOut, MapPin, Package, Plus, Trash2, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { COUPONS } from "@/data/collections";
import { PageBanner } from "@/components/PageBanner";

type Tab = "profile" | "orders" | "addresses" | "designs" | "reminders" | "coupons";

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
      <div className="bg-[#FFF8EF] max-w-md mx-auto px-4 py-16">
        <div className="bg-white border border-[#D6B477]/40 p-8 shadow-sm">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#B87945] font-semibold text-center">
            Frontend Demo Account
          </p>
          <h1 className="font-serif text-3xl font-light text-center text-[#38231E] mt-2">
            {authMode === "login" ? "Welcome Back" : authMode === "signup" ? "Join the Atelier" : "Reset Password"}
          </h1>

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
                className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm"
              />
            )}
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Email address"
              className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm"
            />
            {authMode !== "forgot" && (
              <input
                type="password"
                defaultValue="demo1234"
                placeholder="Password"
                className="w-full border border-[#D6B477]/40 px-3 py-2.5 text-sm"
              />
            )}
            <button type="submit" className="w-full py-3.5 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-[0.2em]">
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
      <div className="flex flex-wrap items-center justify-end gap-3 pb-6 border-b border-[#D6B477]/30 mb-8">
        <div className="flex gap-3">
          <Link href="/rewards" className="px-4 py-2 border border-[#D6B477] text-xs uppercase tracking-wider flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#B87945]" /> Loyalty Rewards
          </Link>
          <button
            type="button"
            onClick={logoutDemo}
            className="px-4 py-2 border border-[#38231E]/30 text-xs uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#F9EFE2]"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-1.5">
          {[
            { id: "profile", label: "My Profile", icon: User },
            { id: "orders", label: `My Orders (${orders.length})`, icon: Package },
            { id: "addresses", label: "Saved Addresses", icon: MapPin },
            { id: "designs", label: `Saved Cake Designs (${savedDesigns.length})`, icon: CakeSlice },
            { id: "reminders", label: "Birthday & Anniversary Reminders", icon: Bell },
            { id: "coupons", label: "Available Coupons", icon: Award },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as Tab)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider text-left border transition-colors ${
                  tab === item.id
                    ? "bg-[#581C2B] text-[#FFF8EF] border-[#581C2B]"
                    : "bg-white text-[#38231E] border-[#D6B477]/30 hover:bg-[#F9EFE2]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-9 bg-white border border-[#D6B477]/35 p-6 sm:p-8">
          {tab === "profile" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold">Patron Profile</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 bg-[#F9EFE2]"><p className="text-xs text-[#B87945]">Name</p><p className="font-semibold">{user.name}</p></div>
                <div className="p-4 bg-[#F9EFE2]"><p className="text-xs text-[#B87945]">Email</p><p className="font-semibold">{user.email}</p></div>
                <div className="p-4 bg-[#F9EFE2]"><p className="text-xs text-[#B87945]">Phone</p><p className="font-semibold">{user.phone}</p></div>
                <div className="p-4 bg-[#F9EFE2]"><p className="text-xs text-[#B87945]">Membership Tier</p><p className="font-semibold">{user.tier}</p></div>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold">Order History</h2>
              {orders.map((o) => (
                <div key={o.id} className="p-4 border border-[#D6B477]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm text-[#581C2B]">{o.id}</p>
                    <p className="text-xs text-[#38231E]/70">{o.date} • {o.items.length} item(s)</p>
                    <p className="text-xs mt-1">{o.deliveryAddress}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-xl font-semibold">₹{o.total.toLocaleString("en-IN")}</span>
                    <Link href="/track-order" className="px-4 py-2 bg-[#38231E] text-[#FFF8EF] text-xs uppercase tracking-wider">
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
                  <div key={a.id} className="p-4 border border-[#D6B477]/40 flex justify-between items-start">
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
                className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-[#D6B477]/20"
              >
                <input value={newLine} onChange={(e) => setNewLine(e.target.value)} placeholder="Add new street address..." className="flex-1 border border-[#D6B477]/40 px-3 py-2 text-xs" />
                <input value={newCity} onChange={(e) => setNewCity(e.target.value)} placeholder="City" className="w-32 border border-[#D6B477]/40 px-3 py-2 text-xs" />
                <button type="submit" className="px-4 py-2 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </form>
            </div>
          )}

          {tab === "designs" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold">Saved Custom Cake Designs</h2>
              {savedDesigns.length === 0 ? (
                <p className="text-sm text-[#38231E]/65">No saved designs yet. Visit the Custom Cake Builder to craft one!</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedDesigns.map((d) => (
                    <div key={d.id} className="p-4 border border-[#D6B477]/40 flex justify-between items-start">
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
                  <div key={r.id} className="p-3.5 bg-[#F9EFE2] flex items-center justify-between text-xs">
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
                className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-[#D6B477]/20"
              >
                <input value={remTitle} onChange={(e) => setRemTitle(e.target.value)} placeholder="e.g. Sister's Birthday" className="flex-1 border border-[#D6B477]/40 px-3 py-2 text-xs" />
                <input type="date" value={remDate} onChange={(e) => setRemDate(e.target.value)} className="border border-[#D6B477]/40 px-3 py-2 text-xs" />
                <button type="submit" className="px-4 py-2 bg-[#581C2B] text-[#FFF8EF] text-xs uppercase tracking-wider">Save Reminder</button>
              </form>
            </div>
          )}

          {tab === "coupons" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold">Available Atelier Coupons</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {COUPONS.map((c) => (
                  <div key={c.code} className="p-4 border border-dashed border-[#581C2B] bg-[#F9EFE2]">
                    <p className="font-mono text-base font-bold text-[#581C2B]">{c.code}</p>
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
