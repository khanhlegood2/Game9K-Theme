const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { act } = React;
const storage = require("../src/lib/indexedDb.ts");
const { LanguageProvider } = require("../src/components/i18n/LanguageProvider.tsx");
const { FolioExhibit } = require("../src/components/FolioExhibit.tsx");

test("Folio frames request a measurement on hydration and load, and safely fit the inspector", async () => {
  storage.getStoredValue = async () => undefined;
  storage.setStoredValue = async () => undefined;
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://game9k.example/", pretendToBeVisual: true
  });
  const keys = ["window", "self", "document", "navigator", "Node", "NodeFilter", "Element", "Text", "MutationObserver", "HTMLElement", "SVGElement"];
  const originals = new Map(keys.map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const key of keys) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: dom.window[key] });
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  // Intercept messages even when the effect runs immediately after mounting.
  const messages = [];
  const patched = new WeakSet();
  const prototype = dom.window.HTMLIFrameElement.prototype;
  const contentWindow = Object.getOwnPropertyDescriptor(prototype, "contentWindow");
  Object.defineProperty(prototype, "contentWindow", {
    ...contentWindow,
    get() {
      const child = contentWindow.get.call(this);
      if (child && !patched.has(child)) {
        patched.add(child);
        child.postMessage = (data, target) => messages.push({ data, target });
      }
      return child;
    }
  });
  const { createRoot } = require("react-dom/client");
  const root = createRoot(dom.window.document.getElementById("root"));
  try {
    await act(async () => root.render(React.createElement(LanguageProvider, null,
      React.createElement(FolioExhibit, { plate: "heart", label: "Mô hình", description: "Minh họa" })
    )));
    const frame = dom.window.document.querySelector("iframe");
    const isMeasurement = (message) => message.data.type === "game9k:folio:measure";
    assert.ok(messages.some(isMeasurement), "request after installing the parent listener");
    messages.length = 0;
    await act(async () => frame.dispatchEvent(new dom.window.Event("load")));
    assert.ok(messages.some(isMeasurement), "request again if the child loads after hydration");

    const send = (data, source = frame.contentWindow) => dom.window.dispatchEvent(
      new dom.window.MessageEvent("message", { source, data })
    );
    send({ folio: "heart", h: 700 }, dom.window); // not this frame
    send({ folio: "grid", h: 700 });
    send({ folio: "heart", h: Infinity });
    assert.equal(frame.style.height, "");
    send({ folio: "heart", h: 645.3 });
    assert.equal(frame.style.height, "646px");
    assert.equal(frame.parentElement.style.height, "auto", "the wrapper includes its borders outside the frame");
    send({ folio: "heart", h: 400.2 });
    assert.equal(frame.style.height, "401px", "closing the inspector can shrink the frame");
    send({ folio: "heart", h: 5000 });
    assert.equal(frame.style.height, "1200px", "unreasonable measurements are capped");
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

test("each Folio measures its plate and answers only its parent", () => {
  for (const name of ["heart", "grid", "hashmap", "attention"]) {
    const html = fs.readFileSync(path.join(__dirname, "../public/folio", `${name}.html`), "utf8");
    const start = html.lastIndexOf("// Tell the page around us how tall we are.");
    const end = html.indexOf("</script>", start);
    assert.ok(start >= 0 && end > start, name);
    const dom = new JSDOM('<!doctype html><iframe></iframe>', {
      url: "https://game9k.example/", runScripts: "outside-only", pretendToBeVisual: true
    });
    const child = dom.window.document.querySelector("iframe").contentWindow;
    const doc = child.document;
    try {
      doc.open();
      doc.write('<!doctype html><html><body><figure class="plate"></figure></body></html>');
      doc.close();
      let height = 345.25;
      const plate = doc.querySelector(".plate");
      plate.getBoundingClientRect = () => ({ height });
      let resize;
      child.ResizeObserver = class {
        constructor(callback) { resize = callback; }
        observe(element) { assert.equal(element, plate, name); }
      };
      const messages = [];
      dom.window.postMessage = (data, target) => messages.push({ data, target });
      child.eval(html.slice(start, end));
      assert.equal(messages.at(-1).data.folio, name);
      assert.equal(messages.at(-1).data.h, 345.25, name);
      assert.equal(messages.at(-1).target, "*", name);

      messages.length = 0;
      child.dispatchEvent(new child.MessageEvent("message", { source: child, data: { type: "game9k:folio:measure" } }));
      assert.equal(messages.length, 0, `${name} ignores another source`);
      height = 620.5;
      child.dispatchEvent(new child.MessageEvent("message", { source: dom.window, data: { type: "game9k:folio:measure" } }));
      assert.equal(messages.at(-1).data.folio, name);
      assert.equal(messages.at(-1).data.h, 620.5, name);
      assert.equal(messages.at(-1).target, "*", name);
      height = 345.25;
      resize();
      assert.equal(messages.at(-1).data.h, height, `${name} observes shrinking as well as growth`);
    } finally { dom.window.close(); }
  }
});
