"use client";

import { useEffect, useRef } from "react";

/**
 * Scales a 360px-wide drawn screen (.device-ui) to whatever width this
 * box has, for screens that sit inside a photo rather than a Device
 * frame. Sets --s, which .device-ui reads.
 */
export default function ScaledScreen({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--s", String(el.clientWidth / 360));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className={`overflow-hidden ${className}`} style={style}>
      {children}
    </div>
  );
}
