"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";

// ─── Config ────────────────────────────────────────────────────────────────────
/** Promotion end time — 2026-02-20 23:59:59 America/Los_Angeles (UTC-8 in Feb) */
const PROMO_END_ISO = "2026-02-21T07:59:59Z"; // equivalent to 2026-02-20 23:59:59 PST

const CTA_HREF = "/make/ai-video-generator";

// Placeholder mosaic images (will be replaced with real Seedance assets later)
const mosaicImages = [
  "/templates/template-0.png",
  "/templates/template-1.png",
  "/templates/template-2.png",
  "/templates/template-3.png",
  "/templates/template-4.png",
  "/templates/template-5.png",
  "/templates/template-6.png",
  "/templates/template-7.png",
  "/templates/template-8.png",
  "/templates/template-9.png",
  "/templates/template-10.png",
  "/templates/template-11.png",
  "/templates/template-12.png",
  "/templates/template-13.png",
  "/templates/template-14.png",
];

// ─── Countdown helpers ─────────────────────────────────────────────────────────
interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calcTimeLeft(endMs: number): TimeLeft {
  const diff = endMs - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const hours = Math.floor((diff / 1000 / 60 / 60) % 24);
  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  return { days, hours, minutes, seconds, expired: false };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

// ─── Sub-components ────────────────────────────────────────────────────────────

/** Single countdown digit block */
function CountdownBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      {/* Updated border to white/[0.03] as requested */}
      <div className="w-[56px] h-[56px] md:w-[64px] md:h-[64px] rounded-[8px] border border-white/[0.03] bg-white/[0.04] flex items-center justify-center">
        <span className="text-white font-['Outfit',sans-serif] font-bold text-[28px] md:text-[32px] leading-none tabular-nums">
          {value}
        </span>
      </div>
      <span className="text-white/40 text-[11px] font-['Outfit',sans-serif] mt-1.5 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

/** Mosaic tile */
function MosaicTile({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  return (
    <div className={`relative group overflow-hidden rounded-[6px] ${className ?? ""}`}>
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover"
        loading="lazy"
      />
      {/* Hover Overlay with "Use Template" CTA */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
         {/* Bottom gradient mask */}
         <div className="absolute bottom-0 left-0 right-0 h-[64px] z-10 pointer-events-none bg-gradient-to-t from-black/60 to-transparent" />
         
         {/* CTA Button */}
         <div className="absolute bottom-[8px] left-[8px] right-[8px] z-20 flex justify-center">
            <button
              type="button"
              className="w-full h-[28px] rounded-[999px] bg-white text-black text-[10px] md:text-[11px] font-medium flex items-center justify-center cursor-pointer shadow-sm transition-transform duration-200 active:scale-[0.98]"
            >
              Use Template
            </button>
         </div>
      </div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function SeedancePromoFloor() {
  const endMs = new Date(PROMO_END_ISO).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calcTimeLeft(endMs));

  const tick = useCallback(() => {
    setTimeLeft(calcTimeLeft(endMs));
  }, [endMs]);

  useEffect(() => {
    tick(); // sync on mount
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tick]);

  return (
    <section className="w-full px-4 md:px-8 py-0 relative z-10">
      {/* 
        Background Changes:
        1. Enhanced gradient for more visible depth (from subtle purple-blue to deep black)
        2. Removed border as requested
      */}
      <div 
        className="w-full rounded-[16px] overflow-hidden"
        style={{
          background: "radial-gradient(circle at top left, rgba(54, 67, 255, 0.08) 0%, rgba(17, 17, 19, 1) 40%, rgba(5, 5, 6, 1) 100%)"
        }}
      >
        {/* Desktop: side-by-side | Mobile: stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
          {/* ── Left: promo card ───────────────────────────────────── */}
          <div className="flex flex-col justify-start gap-5 p-6 md:p-8 lg:p-10 h-full">
            {/* Title */}
            <h2 className="text-white font-['Outfit',sans-serif] font-extrabold text-[28px] md:text-[36px] leading-[1.15] tracking-tight">
              Seedance 2.0{" "}
              <span className="block">Unlimited</span>
            </h2>

            {/* Subtitle */}
            <p className="text-white/50 text-[13px] md:text-[14px] font-['Outfit',sans-serif] leading-[20px] max-w-[280px]">
              Explore Topview gallery for stunning Seedance 2.0 creations
            </p>

            {/* Countdown */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-white/50 text-[12px] font-['Outfit',sans-serif]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="opacity-60"
                >
                  <path
                    d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm1-8h4v2h-6V7h2v5z"
                    fill="currentColor"
                  />
                </svg>
                <span>{timeLeft.expired ? "Offer has ended" : "Limited Time Access"}</span>
              </div>
              <div className="flex items-start gap-2">
                <CountdownBlock value={pad2(timeLeft.days)} label="Days" />
                <CountdownBlock value={pad2(timeLeft.hours)} label="Hours" />
                <CountdownBlock value={pad2(timeLeft.minutes)} label="Minutes" />
                <CountdownBlock value={pad2(timeLeft.seconds)} label="Seconds" />
              </div>
            </div>

            {/* 
              Primary CTA - Updated to match "Start for Free" button hover effect
              Uses layered approach: default solid bg, hover gradient overlay
            */}
            <Link href={CTA_HREF} className="mt-2">
              <button
                type="button"
                className="relative w-full max-w-[260px] h-[44px] rounded-[8px] text-white text-[14px] font-['Outfit',sans-serif] font-bold cursor-pointer overflow-hidden group transition-all duration-200 active:scale-[0.98]"
              >
                {/* Default Background */}
                <div className="absolute inset-0 bg-[#3643ff] rounded-[8px] transition-opacity duration-300 group-hover:opacity-0" />

                {/* Hover Gradient Background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-[8px] transition-opacity duration-300"
                  style={{ backgroundImage: "linear-gradient(rgb(51, 65, 255) 0%, rgb(129, 162, 252) 100%), linear-gradient(90deg, rgb(54, 67, 255) 0%, rgb(54, 67, 255) 100%)" }}
                />

                {/* Default Inner Shadow */}
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_1px_20px_6px_rgba(255,255,255,0.16)] rounded-[8px] transition-opacity duration-300 group-hover:opacity-0" />

                {/* Hover Inner Shadows */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 shadow-[inset_0px_0px_12px_0px_rgba(241,201,255,0.2),inset_0px_1px_8px_0px_rgba(255,255,255,0.12),inset_0px_1px_20px_6px_rgba(255,255,255,0.16)] rounded-[8px] transition-opacity duration-300" />

                <span className="relative z-10">Try Seedance 2.0</span>
              </button>
            </Link>
          </div>

          {/* ── Right: mosaic grid ─────────────────────────────────── */}
          <div className="hidden md:flex flex-col p-6 md:p-8 lg:p-10 pl-0">
            <div className="grid grid-cols-5 grid-rows-3 gap-2 w-full h-full min-h-[320px]">
              {/* Row 1 */}
              <MosaicTile src={mosaicImages[0]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[1]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[2]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[3]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[4]} className="col-span-1 row-span-2" />

              {/* Row 2 */}
              <MosaicTile src={mosaicImages[5]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[6]} className="col-span-1 row-span-2" />
              <MosaicTile src={mosaicImages[7]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[8]} className="col-span-1 row-span-1" />

              {/* Row 3 */}
              <MosaicTile src={mosaicImages[9]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[10]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[11]} className="col-span-1 row-span-1" />
              <MosaicTile src={mosaicImages[12]} className="col-span-1 row-span-1" />
            </div>

            {/* 
              "View all" Button - Updated to match TemplateSection style exactly
              Same background gradients, shadows, and hover effects
            */}
            <div className="flex justify-end mt-4">
              <Link href={CTA_HREF}>
                <button
                  onClick={() => {}}
                  className="relative z-10 pointer-events-auto backdrop-blur-[20px] border border-[rgba(255,255,255,0.03)] px-12 py-3 rounded-[12px] group overflow-hidden w-[200px] transition-all duration-300 active:scale-95"
                  style={{
                    background: "linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.08) 100%), linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.08) 100%)"
                  }}
                >
                  {/* Default Shadow State */}
                  <div className="absolute inset-0 shadow-[inset_0px_1px_24px_6px_rgba(255,255,255,0.16)] pointer-events-none transition-opacity duration-300 group-hover:opacity-0" />

                  {/* Hover Background & Shadow State */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[inset_0px_0px_12px_0px_rgba(241,201,255,0.2),inset_0px_1px_8px_0px_rgba(255,255,255,0.12),inset_0px_1px_20px_6px_rgba(255,255,255,0.16)]"
                    style={{
                      background: "linear-gradient(90deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.24) 100%), linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.08) 100%)"
                    }}
                  />

                  <span className="relative text-white font-['Outfit',sans-serif] font-bold text-[16px] leading-[24px]">
                    View all
                  </span>
                </button>
              </Link>
            </div>
          </div>

          {/* ── Mobile-only: smaller mosaic (2x2 teaser) ──────────── */}
          <div className="md:hidden p-6 pt-0">
            <div className="grid grid-cols-2 gap-2">
              <MosaicTile src={mosaicImages[0]} className="aspect-video" />
              <MosaicTile src={mosaicImages[1]} className="aspect-video" />
              <MosaicTile src={mosaicImages[2]} className="aspect-video" />
              <MosaicTile src={mosaicImages[3]} className="aspect-video" />
            </div>
            <div className="flex justify-center mt-4">
              <Link href={CTA_HREF}>
                <button
                  className="relative z-10 pointer-events-auto backdrop-blur-[20px] border border-[rgba(255,255,255,0.03)] px-12 py-3 rounded-[12px] group overflow-hidden w-[200px] transition-all duration-300 active:scale-95"
                  style={{
                    background: "linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.08) 100%), linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.08) 100%)"
                  }}
                >
                  {/* Default Shadow State */}
                  <div className="absolute inset-0 shadow-[inset_0px_1px_24px_6px_rgba(255,255,255,0.16)] pointer-events-none transition-opacity duration-300 group-hover:opacity-0" />

                  {/* Hover Background & Shadow State */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[inset_0px_0px_12px_0px_rgba(241,201,255,0.2),inset_0px_1px_8px_0px_rgba(255,255,255,0.12),inset_0px_1px_20px_6px_rgba(255,255,255,0.16)]"
                    style={{
                      background: "linear-gradient(90deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.24) 100%), linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.08) 100%)"
                    }}
                  />

                  <span className="relative text-white font-['Outfit',sans-serif] font-bold text-[16px] leading-[24px]">
                    View all
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
