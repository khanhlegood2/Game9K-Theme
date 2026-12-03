"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

// Load the large homepage only when it is first visited, including in its server HTML.
const PortalHome = dynamic(() => import("@/components/PortalHome").then((module) => module.PortalHome));

type HomeRetentionProps = { isHome: boolean; home: ReactNode; children: ReactNode };

/** Keep the expensive iframe documents alive after the homepage is first visited. */
export function HomeRetention({ isHome, home, children }: HomeRetentionProps) {
  const [visited, setVisited] = useState(isHome);
  useEffect(() => { if (isHome) setVisited(true); }, [isHome]);

  return (
    <>
      {/* Keep the active route before the retained home in document order. */}
      {children}
      {(isHome || visited) && <div data-retained-home hidden={!isHome}>{home}</div>}
    </>
  );
}

export function RetainedHome({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";
  // Unmounting animated SVG/WebGL frames can block route transitions. Hiding
  // the visited home preserves their state; their visibility observers pause
  // the demos until the visitor returns. A fresh non-home visit mounts none.
  return <HomeRetention isHome={isHome} home={<PortalHome />}>{children}</HomeRetention>;
}
