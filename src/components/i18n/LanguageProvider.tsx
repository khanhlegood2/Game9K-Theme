"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Language } from "@/i18n/translations";
import { translateText } from "@/i18n/translate";
import { getStoredValue, setStoredValue } from "@/lib/indexedDb";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: "vi",
  setLanguage: () => undefined
});

const ATTRIBUTE_KEYS = ["aria-label", "aria-description", "aria-roledescription", "title", "alt", "placeholder", "data-tooltip", "content"];
const EXCLUDED = 'script, style, noscript, [translate="no"], [data-i18n-ignore], [contenteditable="true"]';

type OriginalText = { source: string; rendered: string };
type TranslationCache = {
  text: WeakMap<Text, OriginalText>;
  attributes: WeakMap<Element, Map<string, OriginalText>>;
};

function translateNode(node: Text, language: Language, cache: TranslationCache) {
  if (!node.parentElement || node.parentElement.closest(EXCLUDED) || node.parentElement.closest("textarea")) return;
  let original = cache.text.get(node);
  // React and interactive figures can replace a node's content after it was translated.
  if (!original || node.data !== original.rendered) {
    original = { source: node.data, rendered: node.data };
    cache.text.set(node, original);
  }
  const next = translateText(original.source, language);
  original.rendered = next;
  if (node.data !== next) node.data = next;
}

function translateAttribute(element: Element, name: string, language: Language, cache: TranslationCache) {
  if (!element.hasAttribute(name) || element.closest(EXCLUDED)) return;
  // Only human-readable metadata belongs to the translation layer.
  if (name === "content" && (element.tagName !== "META" || !/^(description|og:title|og:description|twitter:title|twitter:description)$/.test(element.getAttribute("name") ?? element.getAttribute("property") ?? ""))) return;

  const current = element.getAttribute(name) ?? "";
  let attributes = cache.attributes.get(element);
  if (!attributes) {
    attributes = new Map();
    cache.attributes.set(element, attributes);
  }
  let original = attributes.get(name);
  if (!original || current !== original.rendered) {
    original = { source: current, rendered: current };
    attributes.set(name, original);
  }
  const next = translateText(original.source, language);
  original.rendered = next;
  if (current !== next) element.setAttribute(name, next);
}

function applyLanguage(root: Node, language: Language, cache: TranslationCache) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateNode(root as Text, language, cache);
    return;
  }
  if (root instanceof Element && root.closest(EXCLUDED)) return;

  const processElement = (element: Element) => {
    for (const name of ATTRIBUTE_KEYS) translateAttribute(element, name, language, cache);
  };
  if (root instanceof Element) processElement(root);

  const documentRef = root.ownerDocument ?? document;
  const walker = documentRef.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node instanceof Element && node.matches(EXCLUDED)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.nodeType === Node.TEXT_NODE) translateNode(node as Text, language, cache);
    else if (node instanceof Element) processElement(node);
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("vi");
  const selectedByUser = useRef(false);
  const cache = useRef<TranslationCache>({ text: new WeakMap(), attributes: new WeakMap() });

  const setLanguage = useCallback((next: Language) => {
    selectedByUser.current = true;
    setLanguageState(next);
    void setStoredValue("game9k-language", next).catch(() => {
      // The selected language remains active for this session if IndexedDB is unavailable.
    });
  }, []);

  useEffect(() => {
    let active = true;
    void getStoredValue<Language>("game9k-language").then((saved) => {
      // A slow storage read must not undo a choice made immediately after page load.
      if (active && !selectedByUser.current && (saved === "vi" || saved === "en")) setLanguageState(saved);
    }).catch(() => {
      // Keep Vietnamese as the default if IndexedDB is unavailable.
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    const translations = cache.current;
    applyLanguage(document.head, language, translations);
    applyLanguage(document.body, language, translations);

    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData") {
          translateNode(record.target as Text, language, translations);
        } else if (record.type === "attributes" && record.target instanceof Element && record.attributeName) {
          translateAttribute(record.target, record.attributeName, language, translations);
        } else {
          for (const node of Array.from(record.addedNodes)) applyLanguage(node, language, translations);
        }
      }
    });

    const options: MutationObserverInit = {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRIBUTE_KEYS
    };
    observer.observe(document.head, options);
    observer.observe(document.body, options);
    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
