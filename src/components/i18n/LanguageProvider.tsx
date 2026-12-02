"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Language } from "@/i18n/translations";
import { enToVi, viToEn } from "@/i18n/translations";
import { getStoredValue, setStoredValue } from "@/lib/indexedDb";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: "vi",
  setLanguage: () => undefined
});

const ATTRIBUTE_KEYS = ["aria-label", "aria-description", "title", "alt", "placeholder", "data-tooltip", "content"];

function normalise(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function translated(value: string, language: Language) {
  const key = normalise(value);
  if (!key) return value;
  const result = language === "en" ? viToEn[key] : enToVi[key];
  if (result !== undefined) {
    const leading = value.match(/^\\s*/)?.[0] ?? "";
    const trailing = value.match(/\\s*$/)?.[0] ?? "";
    return leading + result + trailing;
  }

  const countLabel = key.match(/^(\\d{2} \/ \\d{2}) hồ sơ đang hiển thị$/);
  if (language === "en" && countLabel) return value.replace(countLabel[0], `${countLabel[1]} dossiers displayed`);
  const englishCountLabel = key.match(/^(\\d{2} \/ \\d{2}) dossiers displayed$/);
  if (language === "vi" && englishCountLabel) return value.replace(englishCountLabel[0], `${englishCountLabel[1]} hồ sơ đang hiển thị`);
  return value;
  const leading = value.match(/^\s*/)?.[0] ?? "";
  const trailing = value.match(/\s*$/)?.[0] ?? "";
  return leading + result + trailing;
}

function applyLanguage(root: Node, language: Language) {
  const documentRef = root.ownerDocument ?? document;
  const walker = documentRef.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current: Node | null;
  while ((current = walker.nextNode())) {
    const node = current as Text;
    const next = translated(node.data, language);
    if (next !== node.data) node.data = next;
  }

  const elements = root instanceof Element ? [root, ...Array.from(root.querySelectorAll("*"))] : Array.from((root as ParentNode).querySelectorAll?.("*") ?? []);
  for (const element of elements) {
    for (const attribute of ATTRIBUTE_KEYS) {
      if (!element.hasAttribute(attribute)) continue;
      const currentValue = element.getAttribute(attribute) ?? "";
      const nextValue = translated(currentValue, language);
      if (nextValue !== currentValue) element.setAttribute(attribute, nextValue);
    }
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("vi");

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    void setStoredValue("game9k-language", next).catch(() => {
      // The selected language remains active for this session if IndexedDB is unavailable.
    });
  }, []);

  useEffect(() => {
    let active = true;
    void getStoredValue<Language>("game9k-language").then((saved) => {
      if (active && (saved === "vi" || saved === "en")) setLanguageState(saved);
    }).catch(() => {
      // Keep Vietnamese as the default if IndexedDB is unavailable.
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    if (!document.body) return;

    applyLanguage(document.head, language);
    applyLanguage(document.body, language);

    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData" && record.target.nodeType === Node.TEXT_NODE) {
          const text = record.target as Text;
          const next = translated(text.data, language);
          if (next !== text.data) text.data = next;
        }
        for (const node of Array.from(record.addedNodes)) {
          if (node.nodeType === Node.TEXT_NODE) {
            const text = node as Text;
            const next = translated(text.data, language);
            if (next !== text.data) text.data = next;
          } else {
            applyLanguage(node, language);
          }
        }
        if (record.type === "attributes" && record.target instanceof Element) {
          const name = record.attributeName;
          if (name && ATTRIBUTE_KEYS.includes(name)) {
            const value = record.target.getAttribute(name) ?? "";
            const next = translated(value, language);
            if (next !== value) record.target.setAttribute(name, next);
          }
        }
      }
    });

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRIBUTE_KEYS
    });

    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
