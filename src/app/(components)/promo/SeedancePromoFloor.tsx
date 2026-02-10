"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";

// ─── Config ────────────────────────────────────────────────────────────────────
const CTA_HREF = "https://www.topview.ai/seedance-2";

// Seedance video tiles — using video natural aspect ratio
const mosaicTiles = [
  { video: "/templates/seedance/seedance-1.mp4" },
  { video: "/templates/seedance/seedance-2.mp4" },
  { video: "/templates/seedance/seedance-3.mp4" },
  { video: "/templates/seedance/seedance-4.mp4" },
  { video: "/templates/seedance/seedance-5.mp4" },
  { video: "/templates/seedance/seedance-6.mp4" },
  { video: "/templates/seedance/seedance-7.mp4" },
  { video: "/templates/seedance/seedance-8.mp4" },
  { video: "/templates/seedance/seedance-9.mp4" },
  { video: "/templates/seedance/seedance-10.mp4" },
  { video: "/templates/seedance/seedance-11.mp4" },
  { video: "/templates/seedance/seedance-12.mp4" },
  { video: "/templates/seedance/seedance-13.mp4" },
];

// ─── Countdown helpers ─────────────────────────────────────────────────────────
interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

/** 
 * Fake countdown: always expires at the start of the next hour + fixed buffer
 * to show Hours, Minutes, Seconds
 */
function getFakeTimeLeft(): TimeLeft {
  const now = new Date();
  // Target: end of current day (23:59:59) to keep hours relevant
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
  const diff = target.getTime() - now.getTime();
  
  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const hours = Math.floor((diff / 1000 / 60 / 60)); // Total hours left in day
  
  return { hours, minutes, seconds, expired: false };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

// ─── Sub-components ────────────────────────────────────────────────────────────

/** Single countdown digit block */
function CountdownBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div 
        className="w-[60px] h-[60px] md:w-[72px] md:h-[72px] rounded-[8px] flex items-center justify-center relative"
      >
        {/* Border Layer (fixed) */}
        <div 
          className="absolute inset-0 rounded-[8px] p-[1px] bg-gradient-to-b from-white/10 to-transparent pointer-events-none" 
          style={{ mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", maskComposite: "exclude" }} 
        />

        {/* Background Layer (shifted down 3px) */}
        <div 
          className="absolute inset-0 top-[3px] rounded-[8px] pointer-events-none"
          style={{ 
            background: "linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)",
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)"
          }}
        />
        
        {/* Default Inner Shadow (shifted down 3px) */}
        <div className="absolute inset-0 top-[3px] pointer-events-none shadow-[inset_0px_1px_24px_6px_rgba(255,255,255,0.08)] rounded-[8px]" />
        
        {/* 
          Gradient Text
        */}
        <span 
          className="relative z-10 top-[1.5px] font-['Outfit',sans-serif] font-bold text-[28px] md:text-[36px] leading-none tabular-nums bg-clip-text text-transparent"
          style={{
            backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 255, 255, 0.7) 100%)",
            textShadow: "0px 2px 10px rgba(0,0,0,0.2)"
          }}
          suppressHydrationWarning
        >
          {value}
        </span>
      </div>
      <span className="text-white/40 text-[10px] font-['Outfit',sans-serif] mt-2 uppercase tracking-widest font-medium">
        {label}
      </span>
    </div>
  );
}

/** Separator dot between countdown blocks */
function CountdownSeparator() {
  return (
    <div className="flex flex-col h-[60px] md:h-[72px] justify-center pb-1 px-1">
      <div className="flex flex-col gap-3">
        <div className="w-[4px] h-[4px] rounded-full bg-white/20" />
        <div className="w-[4px] h-[4px] rounded-full bg-white/20" />
      </div>
    </div>
  );
}

/** Sound icon component */
const SoundIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23 9L17 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 9L23 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Mosaic tile — video with sound toggle */
function MosaicTile({
  video,
  aspect,
}: {
  video: string;
  aspect?: string;
}) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = React.useState(true);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="relative group cursor-pointer rounded-[8px] flex flex-col overflow-hidden h-full">
      {/* Video Frame */}
      <div className={`relative w-full overflow-hidden rounded-[8px] ${aspect || ''}`}>
        <video
          ref={videoRef}
          src={video}
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
          autoPlay
        />

        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-white/10 pointer-events-none rounded-[inherit]" />

        {/* Top Right Sound Icon & Gradient - visible on hover */}
        <div className="absolute top-0 left-0 right-0 h-[55px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
          {/* Gradient Mask */}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0.24)] to-transparent" />

          {/* Sound Button */}
          <div className="absolute top-2 right-2 pointer-events-auto">
            <button
              onClick={toggleMute}
              className="w-8 h-8 rounded-full bg-[rgba(0,0,0,0.5)] backdrop-blur backdrop-filter flex items-center justify-center relative overflow-hidden group/sound"
            >
              <SoundIcon />
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_1px_24px_6px_rgba(255,255,255,0.16)]" />
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover/sound:opacity-100 shadow-[inset_0px_0px_12px_0px_rgba(241,201,255,0.2),inset_0px_1px_8px_0px_rgba(255,255,255,0.12)] transition-opacity" />
            </button>
          </div>
        </div>

        {/* Hover: bottom gradient + CTA */}
        <div className="absolute bottom-0 left-0 right-0 h-[64px] z-20 pointer-events-none bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" />
        <div className="absolute bottom-[12px] left-[12px] right-[12px] z-30 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-300 ease-out">
          <button
            type="button"
            className="w-full h-[32px] rounded-[999px] bg-white text-black text-[12px] font-medium flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-[#E5E5E5] active:scale-[0.98]"
          >
            Try now
          </button>
        </div>
      </div>
    </div>
  );
}

/** Shared View All button — exact replica of TemplateSection style */
function ViewAllButton() {
  return (
    <Link href={CTA_HREF}>
      <button
        type="button"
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
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function SeedancePromoFloor() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getFakeTimeLeft());
  const [mounted, setMounted] = useState(false);

  const tick = useCallback(() => {
    setTimeLeft(getFakeTimeLeft());
  }, []);

  useEffect(() => {
    setMounted(true); // Mark as mounted to prevent hydration mismatch
    tick(); // sync on mount
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tick]);

  return (
    <section className="w-full px-4 md:px-8 py-0 relative z-10">
      {/* 
        Linear gradient background: #232326 to transparent (background color)
        Using "from-[#232326] to-transparent" assuming the page bg is black or dark.
        If "背景色" refers to page bg (#000), then to-black works.
      */}
      <div 
        className="relative w-full rounded-[16px] overflow-hidden"
        style={{
          background: "linear-gradient(150deg, #232326 0%, rgba(0,0,0,0) 70%, transparent 100%)"
        }}
      >
        {/* Desktop: side-by-side | Mobile: stacked */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
          {/* ── Left: promo card ───────────────────────────────────── */}
          <div className="flex flex-col justify-start gap-5 p-6 md:p-8 lg:p-10 h-full">
            {/* Title */}
            <h2 className="font-['Outfit',sans-serif] font-semibold text-[28px] md:text-[48px] leading-[1.1] tracking-tight drop-shadow-[0_0_30px_rgba(248,255,170,0.3)]">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "radial-gradient(circle at 30% 50%, #F8FFAA 0%, #FFD699 70%, #FFB088 100%)"
                }}
              >
                Seedance 2.0
              </span>
              <span className="block text-white">Unlimited</span>
            </h2>

            {/* Subtitle */}
            <p className="text-white/50 text-[13px] md:text-[14px] font-['Outfit',sans-serif] leading-[20px] max-w-[280px]">
              Explore Topview for stunning Seedance 2.0 creations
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
              <div className="flex items-start gap-1" suppressHydrationWarning>
                <CountdownBlock value={mounted ? pad2(timeLeft.hours) : "00"} label="Hours" />
                <CountdownSeparator />
                <CountdownBlock value={mounted ? pad2(timeLeft.minutes) : "00"} label="Minutes" />
                <CountdownSeparator />
                <CountdownBlock value={mounted ? pad2(timeLeft.seconds) : "00"} label="Seconds" />
              </div>
            </div>

            {/* Primary CTA */}
            <Link href={CTA_HREF} className="mt-1">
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

          {/* ── Right: waterfall/masonry grid ── */}
          <div className="hidden md:block p-6 md:p-8 lg:p-10 pl-0">
            <div className="relative w-full max-h-[850px] overflow-hidden">
              {/* CSS columns masonry */}
              <div className="columns-1 sm:columns-2 lg:columns-4 xl:columns-5 gap-2 [column-fill:_balance]">
                {mosaicTiles.map((tile, idx) => (
                  <div key={idx} className="break-inside-avoid mb-2">
                    <MosaicTile video={tile.video} />
                  </div>
                ))}
              </div>

              {/* View All Overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-[150px] flex items-end justify-center pb-8 pointer-events-none z-40">
                <div
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, transparent 0%, rgba(5, 5, 6, 1) 99%)"
                  }}
                />
                <ViewAllButton />
              </div>
            </div>
          </div>

          {/* ── Mobile: waterfall 2-col ──────────── */}
          <div className="md:hidden p-6 pt-0">
            <div className="relative max-h-[450px] overflow-hidden">
              <div className="columns-2 gap-2 [column-fill:_balance]">
                {mosaicTiles.slice(0, 6).map((tile, idx) => (
                  <div key={idx} className="break-inside-avoid mb-2">
                    <MosaicTile video={tile.video} />
                  </div>
                ))}
              </div>

              {/* View All Overlay — mobile */}
              <div className="absolute bottom-0 left-0 right-0 h-[120px] flex items-end justify-center pb-6 pointer-events-none z-40">
                <div
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, transparent 0%, rgba(5, 5, 6, 1) 99%)"
                  }}
                />
                <ViewAllButton />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
