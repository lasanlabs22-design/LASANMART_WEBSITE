"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Device from "./Device";
import { AllServicesScreen, HomeScreen, SCREEN_LABELS } from "./AppScreens";
import { ONLINE_SERVICES, OFFLINE_SERVICES } from "@/lib/site";

/* Online and offline taking turns, so the two kinds mix around the ring */
const RING = ONLINE_SERVICES.flatMap((s, i) => [s, OFFLINE_SERVICES[i]]).filter(Boolean);

const artName = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Two phones — Home with the online services in front, the Offline
 * Marketing list behind — inside a slow ring of all 30 services' artwork.
 */
export default function HeroStage() {
  const root = useRef<HTMLDivElement>(null);

  // Layers drift against the cursor at different depths
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ok = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!ok) return;

    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      for (const layer of layers) {
        const d = Number(layer.dataset.depth);
        layer.style.transform = `translate3d(${cx * d}px, ${cy * d}px, 0)`;
      }
      const settled = Math.abs(tx - cx) < 0.001 && Math.abs(ty - cy) < 0.001;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * -1;
      ty = (e.clientY / window.innerHeight - 0.5) * -1;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={root}
      className="relative w-full mx-auto mt-12 sm:mt-14 lg:mt-0 max-w-[560px] h-[470px] sm:h-[560px] lg:h-[640px] rise"
      style={{ animationDelay: "0.4s" }}
    >
      {/* Soft halo behind everything */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(95,37,159,0.24), rgba(255,201,60,0.14) 45%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />

      {/* The ring of service artwork, turning slowly behind the phones */}
      <div aria-hidden className="absolute left-1/2 top-1/2 service-orbit">
        <div className="service-orbit-track" />
        {RING.map((label, i) => {
          const angle = (i / RING.length) * 360;
          return (
            <span
              key={label}
              className="absolute left-0 top-0"
              style={{
                transform: `rotate(${angle}deg) translateY(calc(var(--r) * -1)) rotate(${-angle}deg)`,
              }}
            >
              <Image
                src={`/app/services/${artName(label)}.webp`}
                alt=""
                width={64}
                height={64}
                unoptimized
                draggable={false}
                className="service-orbit-item"
              />
            </span>
          );
        })}
      </div>

      {/* Offline Marketing, behind and to the right */}
      <div className="absolute left-1/2 top-1/2 translate-x-[-4%] -translate-y-[46%]">
        <div data-depth="6">
          <Device
            label={SCREEN_LABELS.offline}
            className="[--s:0.46] sm:[--s:0.56] lg:[--s:0.62] rotate-[7deg]"
          >
            <AllServicesScreen category="offline" />
          </Device>
        </div>
      </div>

      {/* Home, in front */}
      <div className="absolute left-1/2 top-1/2 -translate-x-[86%] sm:-translate-x-[80%] -translate-y-1/2">
        <div data-depth="12">
          <Device
            label={SCREEN_LABELS.home}
            className="[--s:0.56] sm:[--s:0.66] lg:[--s:0.76] -rotate-[3deg]"
          >
            <HomeScreen />
          </Device>
        </div>
      </div>
    </div>
  );
}
