const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { act } = React;
const storage = require("../src/lib/indexedDb.ts");
const { LanguageProvider } = require("../src/components/i18n/LanguageProvider.tsx");
const { LanguageToggle } = require("../src/components/i18n/LanguageToggle.tsx");
const { GameCatalog } = require("../src/components/GameCatalog.tsx");
const { categories, games } = require("../src/lib/catalog.ts");

test("catalog filters preserve illustration frames, state, selection and translated counts", async () => {
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', {
    url: "https://game9k.example/", pretendToBeVisual: true
  });
  const keys = ["window", "self", "document", "navigator", "Node", "NodeFilter", "Element", "Text", "MutationObserver", "HTMLElement", "SVGElement"];
  const originals = new Map(keys.map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const key of keys) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: dom.window[key] });
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  storage.getStoredValue = async () => undefined;
  storage.setStoredValue = async () => undefined;
  const { createRoot } = require("react-dom/client");
  const root = createRoot(dom.window.document.getElementById("root"));
  const doc = dom.window.document;
  const click = async (element) => act(async () => { element.click(); await Promise.resolve(); });

  try {
    await act(async () => {
      root.render(React.createElement(LanguageProvider, null,
        React.createElement(LanguageToggle), React.createElement(GameCatalog)));
    });
    const cards = [...doc.querySelectorAll(".game-card")];
    const frames = cards.map((card) => card.querySelector("iframe"));
    const windows = frames.map((frame, index) => {
      assert.ok(frame.contentWindow);
      frame.contentWindow.__interactionState = `state-${index}`;
      return frame.contentWindow;
    });
    assert.equal(cards.length, games.length);

    async function select(index, language) {
      const buttons = doc.querySelectorAll(".category-tabs button");
      await click(buttons[index]);
      const visible = cards.filter((card) => !card.hidden);
      const expected = games.filter((game) => index === 0 || game.category === categories[index]);
      assert.deepEqual(visible.map((card) => card.querySelector("h3").textContent), expected.map((game) => game.title));
      assert.equal(doc.querySelectorAll('.category-tabs button[aria-pressed="true"]').length, 1);
      assert.equal(buttons[index].getAttribute("aria-pressed"), "true");
      const count = language === "vi" ? `${expected.length} ý tưởng game` : `${expected.length} ${expected.length === 1 ? "game concept" : "game concepts"}`;
      assert.equal(doc.querySelector(".catalog-count").textContent.trim(), count);
      assert.deepEqual([...doc.querySelectorAll(".game-card")], cards, "cards stay mounted and in order");
      cards.forEach((card, i) => {
        assert.strictEqual(card.querySelector("iframe"), frames[i]);
        assert.strictEqual(frames[i].contentWindow, windows[i]);
        assert.equal(frames[i].contentWindow.__interactionState, `state-${i}`);
      });
    }

    for (let i = 0; i < categories.length; i++) await select(i, "vi");
    await select(3, "vi");
    await click(doc.querySelector('.language-toggle button[lang="en"]'));
    assert.equal(doc.documentElement.lang, "en");
    assert.equal(doc.querySelector('.category-tabs button[aria-pressed="true"]').textContent, "Creativity");
    assert.equal(doc.querySelector(".catalog-count").textContent.trim(), "1 game concept");
    assert.match(frames[4].title, /animated Desk computer illustration/);
    for (let i = categories.length - 1; i >= 0; i--) await select(i, "en");
    await click(doc.querySelector('.language-toggle button[lang="vi"]'));
    assert.equal(doc.documentElement.lang, "vi");
    await select(0, "vi");
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
    for (const key of keys) {
      const descriptor = originals.get(key);
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
    delete globalThis.IS_REACT_ACT_ENVIRONMENT;
  }
});
