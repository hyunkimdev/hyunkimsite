"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

/**
 * 관성(inertia) 스무스 스크롤. 알리다홀딩스 등 프리미엄 사이트와 동일한
 * Lenis + GSAP 조합 — Lenis 가 스크롤 위치를 rAF 로 보간하고, GSAP ticker 가
 * Lenis.raf 를 구동한다. Hero(LetterCollision)의 pin/scrub ScrollTrigger 와
 * 스크롤 위치가 어긋나지 않도록 lenis.on("scroll", ScrollTrigger.update) 로 물린다.
 *
 * prefers-reduced-motion 사용자에겐 Lenis 를 아예 켜지 않고 네이티브 스크롤을 둔다.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      // 감속 강도 — 낮을수록 관성이 길다. 0.1 은 은은한 자연스러운 세기.
      lerp: 0.1,
      smoothWheel: true,
      // 터치는 네이티브가 이미 부드러워 스무딩을 끄는 게 오히려 자연스럽다.
      syncTouch: false,
      // 자체 rAF 를 끄고 아래 GSAP ticker 로만 구동 (이중 구동 방지).
      autoRaf: false,
    });

    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __lenis: Lenis }).__lenis = lenis;
    }

    lenis.on("scroll", ScrollTrigger.update);

    // GSAP ticker 가 프레임마다 Lenis 를 구동 (Lenis 자체 rAF 대신).
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
