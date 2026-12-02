"use client";

import { useEffect, useRef, type ReactNode } from "react";

type LensState = {
  x: number;
  y: number;
  left: number;
  top: number;
  size: number;
  opacity: number;
};

export function AtlasMagnifier({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const map = root.querySelector("svg.atlas-map") as SVGSVGElement | null;
    const lens = root.querySelector(".atlas-loupe-frame") as HTMLDivElement | null;
    if (!map || !lens) return;

    const rootElement: HTMLDivElement = root;
    const mapElement: SVGSVGElement = map;
    const lensElement: HTMLDivElement = lens;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    // Clone the same vector map into the glass. Changing its viewBox redraws the underlying map at 1.9x.
    const magnified = mapElement.cloneNode(true) as SVGSVGElement;
    magnified.classList.add("atlas-loupe-svg");
    magnified.setAttribute("aria-hidden", "true");
    magnified.setAttribute("focusable", "false");
    magnified.removeAttribute("role");
    magnified.querySelectorAll("a").forEach((anchor) => {
      anchor.removeAttribute("href");
      anchor.setAttribute("tabindex", "-1");
    });

    const idMap = new Map<string, string>();
    magnified.querySelectorAll("[id]").forEach((element) => {
      const oldId = element.id;
      const newId = oldId + "-loupe";
      idMap.set(oldId, newId);
      element.id = newId;
    });

    [magnified, ...Array.from(magnified.querySelectorAll("*"))].forEach((element) => {
      Array.from(element.attributes).forEach((attribute) => {
        let value = attribute.value;
        value = value.replace(/url\(#([^)]+)\)/g, (_match, id: string) => "url(#" + (idMap.get(id) || id) + ")");
        if ((attribute.name === "href" || attribute.name === "xlink:href") && value.startsWith("#")) {
          const id = value.slice(1);
          value = "#" + (idMap.get(id) || id);
        }
        if (value !== attribute.value) element.setAttribute(attribute.name, value);
      });
    });

    const radius = 76;
    const diameter = radius * 2 + 48;
    const magnification = 1.9;
    lensElement.style.width = diameter + "px";
    lensElement.style.height = diameter + "px";
    lensElement.appendChild(magnified);

    const current: LensState = { x: 700, y: 390, left: 0, top: 0, size: 150, opacity: 0 };
    const target: LensState = { ...current };
    let raf = 0;
    let last = 0;
    let tau = 100;

    function wake() {
      if (!raf) raf = window.requestAnimationFrame(tick);
    }

    function tick(now: number) {
      const dt = Math.min(48, last ? now - last : 16);
      last = now;
      const k = 1 - Math.exp(-dt / tau);
      const ko = 1 - Math.exp(-dt / 140);
      current.x += (target.x - current.x) * k;
      current.y += (target.y - current.y) * k;
      current.left += (target.left - current.left) * k;
      current.top += (target.top - current.top) * k;
      current.size += (target.size - current.size) * k;
      current.opacity += (target.opacity - current.opacity) * ko;

      const half = current.size / 2;
      magnified.setAttribute(
        "viewBox",
        [current.x - half, current.y - half, current.size, current.size].map((n) => n.toFixed(2)).join(" ")
      );
      lensElement.style.transform = "translate3d(" + current.left.toFixed(2) + "px," + current.top.toFixed(2) + "px,0)";
      lensElement.style.opacity = current.opacity.toFixed(3);

      const settled =
        Math.abs(target.x - current.x) < 0.05 &&
        Math.abs(target.y - current.y) < 0.05 &&
        Math.abs(target.left - current.left) < 0.05 &&
        Math.abs(target.top - current.top) < 0.05 &&
        Math.abs(target.size - current.size) < 0.05 &&
        Math.abs(target.opacity - current.opacity) < 0.004;

      if (settled) {
        Object.assign(current, target);
        raf = 0;
        last = 0;
        return;
      }
      raf = window.requestAnimationFrame(tick);
    }

    function moveLens(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const matrix = mapElement.getScreenCTM();
      if (!matrix) return;
      const point = mapElement.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const mapPoint = point.matrixTransform(matrix.inverse());
      const pxPerUnit = Math.max(0.0001, Math.hypot(matrix.a, matrix.b));
      const rect = rootElement.getBoundingClientRect();

      target.x = mapPoint.x;
      target.y = mapPoint.y;
      target.left = event.clientX - rect.left - diameter / 2;
      target.top = event.clientY - rect.top - diameter / 2;
      target.size = diameter / (magnification * pxPerUnit);
      target.opacity = 1;
      tau = current.opacity > 0.5 ? 58 : 110;
      wake();
    }

    function leaveMap() {
      target.opacity = 0;
      tau = 250;
      wake();
    }

    mapElement.addEventListener("pointermove", moveLens);
    mapElement.addEventListener("pointerleave", leaveMap);

    return () => {
      mapElement.removeEventListener("pointermove", moveLens);
      mapElement.removeEventListener("pointerleave", leaveMap);
      if (raf) window.cancelAnimationFrame(raf);
      lensElement.replaceChildren();
    };
  }, []);

  return (
    <div className="atlas-map-viewport" ref={rootRef}>
      {children}
      <div className="atlas-loupe-frame" aria-hidden="true" />
    </div>
  );
}
