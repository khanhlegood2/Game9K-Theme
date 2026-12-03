"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-toggle" role="group" aria-label="Language">
      <button
        type="button"
        translate="no"
        lang="vi"
        className={language === "vi" ? "is-active" : ""}
        aria-pressed={language === "vi"}
        aria-label="Tiếng Việt"
        onClick={() => setLanguage("vi")}
      >
        <span className="language-toggle__wide">🇻🇳 Tiếng Việt</span>
        <span className="language-toggle__short" aria-hidden="true">VI</span>
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        translate="no"
        lang="en"
        className={language === "en" ? "is-active" : ""}
        aria-pressed={language === "en"}
        aria-label="English"
        onClick={() => setLanguage("en")}
      >
        <span className="language-toggle__wide">🇬🇧 English</span>
        <span className="language-toggle__short" aria-hidden="true">EN</span>
      </button>
    </div>
  );
}
