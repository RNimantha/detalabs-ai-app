"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Auto-scrolls the horizontal list inside it one card at a time; pauses while the visitor interacts. */
export function AutoAdvance({ children, interval = 4000 }: { children: ReactNode; interval?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = ref.current?.firstElementChild as HTMLElement | null;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hovering = false;
    let pausedUntil = 0;
    const hold = () => { pausedUntil = Date.now() + 8000; };
    // Only a real mouse counts as hover; iOS fires pointerenter on tap and never leaves.
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovering = true; };
    const leave = () => { hovering = false; };
    const events: [string, EventListener][] = [
      ["pointerdown", hold], ["touchstart", hold], ["wheel", hold], ["focusin", hold],
      ["pointerenter", enter as EventListener], ["pointerleave", leave],
    ];
    events.forEach(([name, fn]) => list.addEventListener(name, fn, { passive: true }));

    const timer = window.setInterval(() => {
      if (hovering || document.hidden || Date.now() < pausedUntil) return;
      const card = list.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + (parseFloat(getComputedStyle(list).columnGap) || 0);
      const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 4;
      list.scrollTo({ left: atEnd ? 0 : list.scrollLeft + step, behavior: "smooth" });
    }, interval);

    return () => {
      window.clearInterval(timer);
      events.forEach(([name, fn]) => list.removeEventListener(name, fn));
    };
  }, [interval]);

  return <div ref={ref}>{children}</div>;
}
