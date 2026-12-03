const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { act } = React;
const { renderToStaticMarkup } = require("react-dom/server");
const { PathnameContext } = require("next/dist/shared/lib/hooks-client-context.shared-runtime");
const { MobileNavigation } = require("../src/components/MobileNavigation.tsx");

const items = [
  { href: "/", label: "Khám phá" },
  { href: "/atlas", label: "Play Atlas" },
  { href: "/standards", label: "Chuẩn Game9K" },
  { href: "/loyalty", label: "Hành trình 9K" },
  { href: "/launchpad", label: "Launchpad" }
];

function navigation(pathname) {
  return React.createElement(PathnameContext.Provider, { value: pathname },
    React.createElement(MobileNavigation, { items }));
}

test("mobile navigation is server-rendered as a native disclosure with real links", () => {
  const doc = new JSDOM(renderToStaticMarkup(navigation("/atlas"))).window.document;
  const menu = doc.querySelector("details.mobile-menu");
  assert.ok(menu);
  assert.equal(menu.open, false);
  assert.equal(menu.querySelector("summary").textContent, "Menu");
  const links = [...menu.querySelectorAll(".mobile-menu__nav a")];
  assert.deepEqual(links.map((link) => link.getAttribute("href")), items.map((item) => item.href));
  assert.deepEqual(links.map((link) => link.getAttribute("aria-current")), [null, "page", null, null, null]);
  assert.equal(menu.querySelector(".mobile-menu__login").getAttribute("href"), "/launchpad");
  assert.ok([...menu.querySelectorAll(".mobile-menu__number, .mobile-menu__arrow")]
    .every((element) => element.getAttribute("aria-hidden") === "true"));
});

test("mobile disclosure closes on navigation, outside interaction, Escape and desktop resize", async () => {
  const dom = new JSDOM('<!doctype html><html><body><header class="site-header"><div id="root"></div></header><button id="outside">Outside</button></body></html>', {
    url: "https://game9k.example/", pretendToBeVisual: true
  });
  const keys = ["window", "self", "document", "navigator", "Node", "NodeFilter", "Element", "Text", "MutationObserver", "HTMLElement", "SVGElement", "ResizeObserver"];
  const originals = new Map(keys.map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const key of keys) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: dom.window[key] });
  let resizeObserver;
  globalThis.ResizeObserver = class {
    constructor(callback) { this.callback = callback; resizeObserver = this; }
    observe(element) { this.element = element; }
    disconnect() { this.disconnected = true; }
  };
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  Object.defineProperty(dom.window, "innerWidth", { configurable: true, writable: true, value: 390 });
  const { createRoot } = require("react-dom/client");
  const root = createRoot(dom.window.document.getElementById("root"));
  const doc = dom.window.document;
  let headerHeight = 67;
  doc.querySelector(".site-header").getBoundingClientRect = () => ({ height: headerHeight });
  const render = async (pathname) => act(async () => { root.render(navigation(pathname)); });

  try {
    await render("/");
    assert.equal(doc.documentElement.style.getPropertyValue("--site-header-height"), "67px");
    assert.strictEqual(resizeObserver.element, doc.querySelector(".site-header"));
    const menu = doc.querySelector("details.mobile-menu");
    const summary = menu.querySelector("summary");
    const outside = doc.getElementById("outside");

    await act(async () => summary.click());
    assert.equal(menu.open, true);
    await act(async () => outside.dispatchEvent(new dom.window.Event("pointerdown", { bubbles: true })));
    assert.equal(menu.open, false);

    await act(async () => { menu.open = true; menu.querySelector("a").focus(); });
    await act(async () => outside.focus());
    assert.equal(menu.open, false);
    assert.strictEqual(doc.activeElement, outside);

    await act(async () => { menu.open = true; menu.querySelector("a").focus(); });
    await act(async () => doc.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
    assert.equal(menu.open, false);
    assert.strictEqual(doc.activeElement, summary);

    await act(async () => {
      menu.open = true;
      const link = menu.querySelector('a[href="/atlas"]');
      link.addEventListener("click", (event) => event.preventDefault(), { once: true });
      link.click();
    });
    assert.equal(menu.open, false);

    await act(async () => { menu.open = true; });
    await render("/atlas");
    assert.equal(menu.open, false);
    assert.equal(menu.querySelector('[aria-current="page"]').getAttribute("href"), "/atlas");
    await render("/games/river-of-courage");
    assert.equal(menu.querySelector('[aria-current="location"]').getAttribute("href"), "/");

    await act(async () => { headerHeight = 124; resizeObserver.callback(); });
    assert.equal(doc.documentElement.style.getPropertyValue("--site-header-height"), "124px");
    await act(async () => { menu.open = true; dom.window.innerWidth = 960; dom.window.dispatchEvent(new dom.window.Event("resize")); });
    assert.equal(menu.open, true);
    await act(async () => { dom.window.innerWidth = 961; dom.window.dispatchEvent(new dom.window.Event("resize")); });
    assert.equal(menu.open, false);
  } finally {
    await act(async () => root.unmount());
    assert.equal(resizeObserver?.disconnected, true);
    assert.equal(doc.documentElement.style.getPropertyValue("--site-header-height"), "");
    dom.window.close();
    for (const key of keys) {
      const descriptor = originals.get(key);
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
    delete globalThis.IS_REACT_ACT_ENVIRONMENT;
  }
});
