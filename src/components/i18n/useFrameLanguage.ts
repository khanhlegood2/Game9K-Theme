"use client";

import { useCallback, useEffect, useRef } from "react";
import { useLanguage } from "./LanguageProvider";

/** Keep an embedded illustration in sync without reloading or weakening its sandbox. */
export function useFrameLanguage() {
  const { language } = useLanguage();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const syncLanguage = useCallback(() => {
    // Sandboxed Anatomy frames have an opaque origin, so their target must be "*".
    // This message contains no private data and the frame only accepts its parent.
    frameRef.current?.contentWindow?.postMessage({ type: "game9k:language", language }, "*");
  }, [language]);

  useEffect(() => { syncLanguage(); }, [syncLanguage]);
  return { language, frameRef, syncLanguage };
}
