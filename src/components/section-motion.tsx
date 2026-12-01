"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targetSelector = "[data-section-motion]";

export function SectionMotion() {
  const path = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate)
      return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<Element, Animation>();
    let initialScan = true;

    const observer = new IntersectionObserver(
      (entries) => {
        const enteredByParent = new Map<Element | null, number>();
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (
            initialScan ||
            reduced.matches ||
            target.contains(document.activeElement)
          )
            continue;

          const parent = target.parentElement;
          const position = enteredByParent.get(parent) ?? 0;
          enteredByParent.set(parent, position + 1);

          const animation = target.animate(
            [
              { opacity: 0.84, transform: "translateY(12px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 220,
              delay: Math.min(position, 2) * 34,
              easing: "cubic-bezier(.23, 1, .32, 1)",
              fill: "backwards",
            },
          );
          animations.set(target, animation);
          const clear = () => animations.delete(target);
          animation.finished.then(clear, clear);
        }
        initialScan = false;
      },
      { rootMargin: "0px 0px -48px 0px" },
    );

    function cancelMotion() {
      for (const animation of animations.values()) animation.cancel();
      animations.clear();
    }

    function keepFocusStill(event: FocusEvent) {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest(targetSelector);
      if (!target) return;
      observer.unobserve(target);
      animations.get(target)?.cancel();
    }

    for (const target of document.querySelectorAll(targetSelector)) {
      observer.observe(target);
    }

    document.addEventListener("focusin", keepFocusStill);
    reduced.addEventListener("change", cancelMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", keepFocusStill);
      reduced.removeEventListener("change", cancelMotion);
      cancelMotion();
    };
  }, [path]);

  return null;
}
