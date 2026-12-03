const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { act } = React;
const storage = require("../src/lib/indexedDb.ts");
const { LanguageProvider, useLanguage } = require("../src/components/i18n/LanguageProvider.tsx");

function setup() {
  const dom = new JSDOM('<!doctype html><html><head><title>Game9K — Chơi để trưởng thành</title><meta name="description" content="Cổng game giáo dục được tuyển chọn theo sứ mệnh, chuẩn an toàn và giá trị phát triển con người."></head><body><div id="root"></div></body></html>', { url: "https://game9k.example/", pretendToBeVisual: true });
  const keys = ["window", "document", "navigator", "Node", "NodeFilter", "Element", "Text", "MutationObserver", "HTMLElement", "SVGElement"];
  const originals = new Map(keys.map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const key of keys) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: dom.window[key] });
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const { createRoot } = require("react-dom/client");
  const root = createRoot(dom.window.document.getElementById("root"));
  return {
    dom, root,
    cleanup: async () => {
      await act(async () => root.unmount());
      dom.window.close();
      for (const key of keys) {
        const descriptor = originals.get(key);
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
      }
      delete globalThis.IS_REACT_ACT_ENVIRONMENT;
    }
  };
}

function Fixture() {
  const { language, setLanguage } = useLanguage();
  const [show, setShow] = React.useState(false);
  return React.createElement("main", null,
    React.createElement("button", { id: "vi", onClick: () => setLanguage("vi") }, "VI"),
    React.createElement("button", { id: "en", onClick: () => setLanguage("en") }, "EN"),
    React.createElement("button", { id: "render", onClick: () => setShow(true) }, "Render"),
    React.createElement("span", { id: "language" }, language),
    React.createElement("p", { id: "copy", "aria-label": "Điều hướng chính" }, "Khám phá"),
    React.createElement("p", { id: "count" }, 6, " concept game"),
    React.createElement("p", { id: "english" }, "Concept only · No release approval"),
    React.createElement("p", { id: "studio" }, "Khu studio"),
    React.createElement("div", { id: "slot" }, show && React.createElement("span", { id: "created" }, "Lòng trắc ẩn")),
    React.createElement("span", { id: "ignored", "data-i18n-ignore": true }, "Khám phá"),
    React.createElement("textarea", { id: "input", defaultValue: "Khám phá" }),
    React.createElement("script", { id: "script", type: "text/plain" }, "Khám phá")
  );
}

const click = async (window, id) => {
  await act(async () => { window.document.getElementById(id).click(); await Promise.resolve(); });
};

test("switches copy, attributes, metadata and dynamically rendered text without touching user content", async () => {
  storage.getStoredValue = async () => undefined;
  storage.setStoredValue = async () => undefined;
  const { dom, root, cleanup } = setup();
  try {
    await act(async () => { root.render(React.createElement(LanguageProvider, null, React.createElement(Fixture))); });
    const doc = dom.window.document;
    assert.equal(doc.getElementById("english").textContent, "Chỉ là concept · Chưa phê duyệt phát hành");
    assert.equal(doc.getElementById("studio").textContent, "Khu studio");
    await click(dom.window, "en");
    assert.equal(doc.documentElement.lang, "en");
    assert.equal(doc.getElementById("copy").textContent, "Explore");
    assert.equal(doc.getElementById("copy").getAttribute("aria-label"), "Main navigation");
    assert.equal(doc.getElementById("count").textContent, "6 game concepts");
    assert.equal(doc.getElementById("english").textContent, "Concept only · No release approval");
    assert.equal(doc.getElementById("studio").textContent, "Studio yard");
    assert.equal(doc.title, "Game9K — Play to grow");
    assert.match(doc.querySelector('meta[name="description"]').content, /^A curated educational game portal/);
    assert.equal(doc.getElementById("ignored").textContent, "Khám phá");
    assert.equal(doc.getElementById("script").textContent, "Khám phá");
    assert.equal(doc.getElementById("input").value, "Khám phá");

    await click(dom.window, "render");
    assert.equal(doc.getElementById("created").textContent, "Compassion");
    await click(dom.window, "vi");
    assert.equal(doc.documentElement.lang, "vi");
    assert.equal(doc.getElementById("copy").textContent, "Khám phá");
    assert.equal(doc.getElementById("created").textContent, "Lòng trắc ẩn");
    assert.equal(doc.getElementById("studio").textContent, "Khu studio");
    assert.equal(doc.getElementById("count").textContent, "6 concept game");
    assert.equal(doc.title, "Game9K — Chơi để trưởng thành");
    await click(dom.window, "en");
    assert.equal(doc.getElementById("created").textContent, "Compassion");
    assert.equal(doc.getElementById("count").textContent, "6 game concepts");
  } finally { await cleanup(); }
});

test("a delayed saved preference does not overwrite a new selection", async () => {
  let finishRead;
  storage.getStoredValue = () => new Promise((resolve) => { finishRead = resolve; });
  const writes = [];
  storage.setStoredValue = async (key, value) => { writes.push([key, value]); };
  const { dom, root, cleanup } = setup();
  try {
    await act(async () => { root.render(React.createElement(LanguageProvider, null, React.createElement(Fixture))); });
    await click(dom.window, "en");
    await act(async () => { finishRead("vi"); await Promise.resolve(); });
    assert.equal(dom.window.document.documentElement.lang, "en");
    assert.equal(dom.window.document.getElementById("copy").textContent, "Explore");
    assert.deepEqual(writes, [["game9k-language", "en"]]);
  } finally { await cleanup(); }
});
