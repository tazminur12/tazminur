"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

export default function PortfolioMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const context = gsap.matchMedia();
    context.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const lenis = new Lenis({ allowNestedScroll: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => context.revert();
  }, []);

  useEffect(() => {
    const context = gsap.matchMedia();
    context.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-intro]", { y: 18 }, {
        y: 0, duration: 0.75, ease: "power3.out", stagger: 0.075, clearProps: "transform",
      });

      const tweens: gsap.core.Tween[] = [];
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          const tween = gsap.fromTo(target, { y: 20 }, {
            y: 0, duration: 0.7, ease: "power3.out", clearProps: "transform",
          });
          tweens.push(tween);
          observer.unobserve(target);
        });
      }, { threshold: 0.1 });
      document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
      return () => {
        observer.disconnect();
        tweens.forEach((tween) => tween.revert());
      };
    });
    return () => context.revert();
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
