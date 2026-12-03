import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    setReady(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(element);
    const onChange = () => {
      if (media.matches) {
        setVisible(true);
        observer.disconnect();
      }
    };
    media.addEventListener("change", onChange);
    return () => { observer.disconnect(); media.removeEventListener("change", onChange); };
  }, []);
  return { ref, ready, visible };
}

export function Reveal({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  const { ref, ready, visible } = useReveal<HTMLDivElement>();
  return <div ref={ref} data-motion-ready={ready} data-visible={visible} data-stagger={index} className={cn("reveal", className)}>{children}</div>;
}

export function CountUp({ from, to, suffix = "" }: { from: number; to: number; suffix?: string }) {
  const [value, setValue] = useState(to);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1000, 1);
      setValue(Math.round(from + (to - from) * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const onChange = () => { if (media.matches) { cancelAnimationFrame(frame); setValue(to); } };
    media.addEventListener("change", onChange);
    return () => { cancelAnimationFrame(frame); media.removeEventListener("change", onChange); };
  }, [from, to]);
  return <><span className="sr-only">{to}{suffix}</span><span aria-hidden="true">{value}{suffix}</span></>;
}