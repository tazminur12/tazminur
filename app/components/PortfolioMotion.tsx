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
    context.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        const lenis = new Lenis({ allowNestedScroll: true });
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);

        const onMenu = (event: Event) => {
          const open = Boolean((event as CustomEvent<{ open?: boolean }>).detail?.open);
          if (open) lenis.stop();
          else lenis.start();
        };
        window.addEventListener("portfolio-menu", onMenu);

        return () => {
          window.removeEventListener("portfolio-menu", onMenu);
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      }
    );
    return () => context.revert();
  }, []);

  useEffect(() => {
    const context = gsap.matchMedia();
    context.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-intro]",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity",
        }
      );

      const tweens: gsap.core.Tween[] = [];
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;

            if (target.hasAttribute("data-reveal-stagger")) {
              const children = target.querySelectorAll("[data-reveal-child]");
              const tween = gsap.fromTo(
                children.length ? children : target,
                { y: 24, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  ease: "power3.out",
                  stagger: 0.08,
                  clearProps: "transform,opacity",
                }
              );
              tweens.push(tween);
            } else {
              const tween = gsap.fromTo(
                target,
                { y: 22, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.75,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                }
              );
              tweens.push(tween);
            }

            observer.unobserve(target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );

      document
        .querySelectorAll("[data-reveal], [data-reveal-stagger]")
        .forEach((element) => observer.observe(element));

      return () => {
        observer.disconnect();
        tweens.forEach((tween) => tween.revert());
      };
    });
    return () => context.revert();
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
