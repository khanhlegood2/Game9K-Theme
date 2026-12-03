const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { act } = React;
const { renderToStaticMarkup } = require("react-dom/server");
const { DetailRetention } = require("../src/components/RetainedGameDetails.tsx");
const { GameDetail } = require("../src/components/GameDetail.tsx");
const GameDetailPage = require("../src/app/games/[slug]/page.tsx").default;
const { games } = require("../src/lib/catalog.ts");
const { shouldRetainGameDetail } = require("../src/lib/retainedDetails.ts");

const retainedGames = games.filter(shouldRetainGameDetail);

function Fixture({ slug }) {
  const [count, setCount] = React.useState(0);
  return React.createElement("main", { "data-fixture": slug },
    React.createElement("input", { defaultValue: "" }),
    React.createElement("iframe", { title: slug }),
    React.createElement("button", { onClick: () => setCount(count + 1) }, String(count))
  );
}

function fixturePage(activeSlug) {
  const views = retainedGames.map(({ slug }) => ({ slug, content: React.createElement(Fixture, { slug }) }));
  const children = activeSlug ? React.createElement("div", { "data-anchor": activeSlug }) : React.createElement("main", { id: "other" }, "Another route");
  return React.createElement(DetailRetention, { activeSlug, views }, children);
}

test("only the two costly WebGL figures use detail retention", () => {
  assert.deepEqual(retainedGames.map((game) => game.anatomy).sort(), ["raptor-engine", "ripple-tank"]);
  assert.equal(retainedGames.length, 2);
  assert.equal(renderToStaticMarkup(fixturePage(null)).includes("data-retained-detail"), false);
  const html = renderToStaticMarkup(fixturePage(retainedGames[0].slug));
  assert.match(html, new RegExp(`data-retained-detail="${retainedGames[0].slug}"`));
  assert.doesNotMatch(html, new RegExp(`data-retained-detail="${retainedGames[1].slug}"`));
});

test("retained detail routes provide a scroll anchor and still render full server content in the layout", async () => {
  for (const game of games) {
    const route = await GameDetailPage({ params: Promise.resolve({ slug: game.slug }) });
    const routeDoc = new JSDOM(renderToStaticMarkup(route)).window.document;
    if (shouldRetainGameDetail(game)) {
      const anchor = routeDoc.querySelector("[data-detail-scroll-anchor]");
      assert.ok(anchor);
      assert.equal(anchor.getAttribute("aria-hidden"), "true");
      assert.equal(anchor.style.height, "1px");
      assert.equal(anchor.style.marginBottom, "-1px");
      const layout = React.createElement(DetailRetention, {
        activeSlug: game.slug,
        views: retainedGames.map((item) => ({ slug: item.slug, content: React.createElement(GameDetail, { game: item }) }))
      }, route);
      const doc = new JSDOM(renderToStaticMarkup(layout)).window.document;
      assert.equal(doc.querySelector("h1").textContent, game.title);
      assert.equal(doc.querySelector("iframe").getAttribute("src"), `/anatomy/${game.anatomy}.html`);
      assert.equal(doc.querySelectorAll("[data-retained-detail]").length, 1);
    } else {
      assert.equal(routeDoc.querySelector("h1").textContent, game.title);
      assert.equal(routeDoc.querySelector("iframe").getAttribute("src"), `/anatomy/${game.anatomy}.html`);
      assert.equal(routeDoc.querySelector("[data-detail-scroll-anchor]"), null);
    }
  }
  await assert.rejects(GameDetailPage({ params: Promise.resolve({ slug: "not-a-game" }) }), (error) =>
    typeof error.digest === "string" && error.digest.includes("404"));
});

test("visited detail frames remain mounted, hidden off-route, and preserve state", async () => {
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
  const render = async (slug) => act(async () => { root.render(fixturePage(slug)); });

  try {
    const [first, second] = retainedGames.map((game) => game.slug);
    await render(null);
    assert.equal(doc.querySelectorAll("[data-retained-detail]").length, 0);

    await render(first);
    const wrapper = doc.querySelector(`[data-retained-detail="${first}"]`);
    const frame = wrapper.querySelector("iframe");
    const frameWindow = frame.contentWindow;
    frameWindow.__state = "kept";
    wrapper.querySelector("input").value = "visitor text";
    await act(async () => wrapper.querySelector("button").click());
    assert.equal(wrapper.hidden, false);

    await render(second);
    const secondWrapper = doc.querySelector(`[data-retained-detail="${second}"]`);
    const secondWindow = secondWrapper.querySelector("iframe").contentWindow;
    assert.equal(wrapper.hidden, true);
    assert.equal(secondWrapper.hidden, false);
    assert.strictEqual(frame.contentWindow, frameWindow);
    assert.equal(frameWindow.__state, "kept");

    await render(null);
    assert.equal(wrapper.hidden, true);
    assert.equal(secondWrapper.hidden, true);
    assert.strictEqual(doc.querySelector("main"), doc.getElementById("other"));
    await render(first);
    assert.equal(wrapper.hidden, false);
    assert.strictEqual(frame.contentWindow, frameWindow);
    assert.equal(wrapper.querySelector("input").value, "visitor text");
    assert.equal(wrapper.querySelector("button").textContent, "1");
    await render(second);
    assert.strictEqual(secondWrapper.querySelector("iframe").contentWindow, secondWindow);
    assert.equal(doc.querySelectorAll("[data-retained-detail]").length, 2);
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
