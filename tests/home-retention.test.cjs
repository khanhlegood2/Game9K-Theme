const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { act } = React;
const { renderToStaticMarkup } = require("react-dom/server");
const { HomeRetention } = require("../src/components/RetainedHome.tsx");
const HomePage = require("../src/app/page.tsx").default;

function Fixture() {
  const [count, setCount] = React.useState(0);
  return React.createElement("main", { id: "home" },
    React.createElement("svg", null, React.createElement("clipPath", { id: "home-clip" })),
    React.createElement("input", { defaultValue: "" }),
    React.createElement("iframe", { title: "Illustration" }),
    React.createElement("button", { onClick: () => setCount(count + 1) }, String(count))
  );
}

function page(isHome) {
  const otherPage = isHome ? null : React.createElement("main", { id: "other" },
    React.createElement("svg", null, React.createElement("clipPath", { id: "other-clip" }))
  );
  return React.createElement(HomeRetention, { isHome, home: React.createElement(Fixture) }, otherPage);
}

test("home retention renders the right content on the server", () => {
  assert.match(renderToStaticMarkup(page(true)), /id="home"/);
  const nonHome = renderToStaticMarkup(page(false));
  assert.match(nonHome, /id="other"/);
  assert.doesNotMatch(nonHome, /id="home"/);
});

test("the home route provides a measurable anchor for Next.js scroll handling", () => {
  const doc = new JSDOM(renderToStaticMarkup(React.createElement(HomePage))).window.document;
  const anchor = doc.querySelector("[data-home-scroll-anchor]");
  assert.ok(anchor);
  assert.equal(anchor.getAttribute("aria-hidden"), "true");
  assert.equal(anchor.style.height, "1px");
  assert.equal(anchor.style.marginBottom, "-1px");
});

test("home mounts on first visit and retains its DOM and state while another route is active", async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: "https://game9k.example/", pretendToBeVisual: true
  });
  const keys = ["window", "self", "document", "navigator", "Node", "NodeFilter", "Element", "Text", "MutationObserver", "HTMLElement", "SVGElement"];
  const originals = new Map(keys.map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const key of keys) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: dom.window[key] });
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const { createRoot } = require("react-dom/client");
  const root = createRoot(dom.window.document.getElementById("root"));
  const doc = dom.window.document;
  const render = async (isHome) => act(async () => { root.render(page(isHome)); });

  try {
    await render(false);
    assert.equal(doc.querySelector("[data-retained-home]"), null, "no home cost on a fresh non-home visit");
    await render(true);
    const home = doc.getElementById("home");
    const wrapper = home.closest("[data-retained-home]");
    const iframe = home.querySelector("iframe");
    const frameWindow = iframe.contentWindow;
    frameWindow.__interactionState = "preserved";
    home.querySelector("input").value = "user text";
    await act(async () => home.querySelector("button").click());
    assert.equal(home.querySelector("button").textContent, "1");
    assert.equal(wrapper.hidden, false);

    await render(false);
    assert.equal(wrapper.hidden, true);
    assert.strictEqual(doc.getElementById("home"), home);
    assert.strictEqual(home.querySelector("iframe").contentWindow, frameWindow);
    assert.equal(frameWindow.__interactionState, "preserved");
    assert.strictEqual(doc.querySelector("main"), doc.getElementById("other"), "active content comes before the hidden home");

    await render(true);
    assert.equal(wrapper.hidden, false);
    assert.strictEqual(doc.getElementById("home"), home);
    assert.strictEqual(home.querySelector("iframe").contentWindow, frameWindow);
    assert.equal(home.querySelector("input").value, "user text");
    assert.equal(home.querySelector("button").textContent, "1");
    assert.equal(doc.getElementById("other"), null);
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
