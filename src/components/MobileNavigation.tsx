"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type NavigationItem = { href: string; label: string };

// Keep this breakpoint aligned with the compact header in mobile.css.
const MOBILE_NAV_MAX_WIDTH = 960;

/** Native details keeps the mobile menu usable before hydration and without JavaScript. */
export function MobileNavigation({ items }: { items: readonly NavigationItem[] }) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname && menuRef.current) menuRef.current.open = false;
    previousPath.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const onOutsidePointer = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };
    const onOutsideFocus = (event: FocusEvent) => {
      const menu = menuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };
    const onEscape = (event: KeyboardEvent) => {
      const menu = menuRef.current;
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    // The header can wrap with enlarged text. Keep anchors and the menu's
    // scrollable area clear of its actual height, rather than a fixed guess.
    const header = menuRef.current?.closest(".site-header");
    const updateHeaderHeight = () => {
      if (header) document.documentElement.style.setProperty("--site-header-height", `${Math.ceil(header.getBoundingClientRect().height)}px`);
    };
    const onResize = () => {
      updateHeaderHeight();
      if (window.innerWidth > MOBILE_NAV_MAX_WIDTH && menuRef.current) menuRef.current.open = false;
    };
    const observer = typeof ResizeObserver === "undefined" || !header ? null : new ResizeObserver(updateHeaderHeight);
    if (header) observer?.observe(header);
    updateHeaderHeight();
    document.addEventListener("pointerdown", onOutsidePointer, true);
    document.addEventListener("focusin", onOutsideFocus);
    document.addEventListener("keydown", onEscape);
    window.addEventListener("resize", onResize);
    return () => {
      observer?.disconnect();
      document.documentElement.style.removeProperty("--site-header-height");
      document.removeEventListener("pointerdown", onOutsidePointer, true);
      document.removeEventListener("focusin", onOutsideFocus);
      document.removeEventListener("keydown", onEscape);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const closeMenu = () => { if (menuRef.current) menuRef.current.open = false; };
  const currentLocation = (href: string) => {
    if (pathname === href) return "page";
    if (href === "/" && pathname?.startsWith("/games/")) return "location";
    return undefined;
  };

  return (
    <details className="mobile-menu" ref={menuRef}>
      <summary className="mobile-menu__trigger">
        <span>Menu</span><span className="mobile-menu__icon" aria-hidden="true" />
      </summary>
      <div className="mobile-menu__panel">
        <div className="mobile-menu__eyebrow" aria-hidden="true"><span>GAME9K / MENU</span><span>01 — {String(items.length).padStart(2, "0")}</span></div>
        <nav className="mobile-menu__nav" aria-label="Điều hướng chính">
          {items.map((item, index) => (
            <Link className="mobile-menu__link" href={item.href} key={item.href} aria-current={currentLocation(item.href)} onClick={closeMenu}>
              <span className="mobile-menu__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
              <span className="mobile-menu__arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <Link className="mobile-menu__login" href="/launchpad" onClick={closeMenu}>Đăng nhập <span aria-hidden="true">↗</span></Link>
      </div>
    </details>
  );
}
