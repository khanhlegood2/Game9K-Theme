const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

function scripts(name) {
  const html = fs.readFileSync(path.join(__dirname, "../public/folio", `${name}.html`), "utf8");
  return [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);
}

function folioKit(name) {
  const kit = scripts(name).find((source) => source.includes("/* Folio kit:"));
  assert.ok(kit, `${name} includes the Folio kit`);
  return kit;
}

test("Folio loupes only create the SVG shadow tree when enabled", () => {
  for (const name of ["heart", "grid", "hashmap", "attention"]) {
    const dom = new JSDOM('<!doctype html><body><div id="fig"><svg id="drawing"><g id="scene"></g></svg></div></body>', {
      url: "https://game9k.example/", runScripts: "outside-only", pretendToBeVisual: true
    });
    try {
      const win = dom.window;
      win.eval(folioKit(name));
      const fig = win.document.getElementById("fig");
      const svg = win.document.getElementById("drawing");
      const lens = win.Folio.live.loupe({ fig, svg, W: 1000, H: 600, sceneId: "scene", mag: 2.6, r: 88 });
      const layer = fig.querySelector(".loupe-layer");
      const use = layer.querySelector("use");
      assert.equal(lens.on, false, name);
      assert.equal(use.hasAttribute("href"), false, `${name}: a hidden lens must not clone an animated scene`);
      lens.toggle(true);
      assert.equal(lens.on, true, name);
      assert.equal(use.getAttribute("href"), "#scene", name);
      assert.equal(layer.style.display, "block", name);
      assert.equal(fig.classList.contains("loupe-on"), true, name);
      lens.toggle(false);
      assert.equal(lens.on, false, name);
      assert.equal(use.hasAttribute("href"), false, name);
      assert.equal(layer.style.display, "none", name);
      lens.toggle();
      assert.equal(use.getAttribute("href"), "#scene", `${name}: it remains possible to reopen the lens`);
    } finally { dom.window.close(); }
  }
});

function simulatedHashMap(reducedMotion = false) {
  const dom = new JSDOM(`<!doctype html><html><body>
    <div id="views"></div><div id="tools"><button data-t="loupe"></button></div>
    <div id="plate"><svg id="plate-svg"></svg></div><span id="readout"></span>
  </body></html>`, { url: "https://game9k.example/folio/hashmap.html", runScripts: "outside-only", pretendToBeVisual: true });
  const win = dom.window;
  let clock = 1000, nextId = 0, intersection;
  let queue = [];
  const intervals = [];
  const writes = [];
  const innerHTML = Object.getOwnPropertyDescriptor(win.Element.prototype, "innerHTML");
  Object.defineProperty(win.Element.prototype, "innerHTML", {
    ...innerHTML,
    set(value) {
      if (this.id === "plate-svg") writes.push("mount");
      else if (this.hasAttribute("data-slot")) writes.push(this.getAttribute("data-slot"));
      innerHTML.set.call(this, value);
    }
  });
  Object.defineProperty(win.performance, "now", { value: () => clock });
  win.matchMedia = () => ({ matches: reducedMotion, addEventListener() {}, removeEventListener() {} });
  win.IntersectionObserver = class {
    constructor(callback) { intersection = callback; }
    observe() {}
    disconnect() {}
  };
  win.ResizeObserver = class { observe() {} disconnect() {} };
  win.HTMLCanvasElement.prototype.getContext = () => null;
  win.requestAnimationFrame = (callback) => { const id = ++nextId; queue.push({ id, callback }); return id; };
  win.cancelAnimationFrame = (id) => { queue = queue.filter((item) => item.id !== id); };
  win.setInterval = (callback, delay) => { intervals.push({ callback, delay }); return intervals.length; };
  win.clearInterval = () => {};

  const all = scripts("hashmap");
  win.eval(folioKit("hashmap"));
  for (const marker of ["/* The true model behind Plate IV", "/* Plate IV: how a hash map resolves collisions"]) {
    const source = all.find((item) => item.includes(marker));
    assert.ok(source, marker);
    win.eval(source);
  }
  writes.length = 0; // Ignore the initial scene mount.
  return {
    dom, win, writes, intervals,
    visible(value) { intersection([{ isIntersecting: value }]); },
    hidden(value) { Object.defineProperty(win.document, "hidden", { configurable: true, value }); },
    frames(count) {
      for (let i = 0; i < count; i++) {
        clock += 1000 / 60;
        const tasks = queue;
        queue = [];
        for (const { callback } of tasks) callback(clock);
      }
    }
  };
}

test("Atlas demonstration stays animated but limits redraws and pauses offscreen", () => {
  const sim = simulatedHashMap();
  try {
    const demo = sim.intervals.find((item) => item.delay === 900);
    assert.ok(demo, "automatic demonstration is still available");
    demo.callback();
    assert.equal(sim.win.Plate.info().busy, true);
    sim.frames(60);
    const movingRedraws = sim.writes.filter((name) => name === "air").length;
    assert.ok(movingRedraws >= 10 && movingRedraws <= 22, `60 display frames produced ${movingRedraws} moving SVG redraws`);
    assert.equal(sim.win.Plate.info().busy, true, "the demonstration remains in progress");

    sim.visible(false);
    sim.writes.length = 0;
    sim.frames(60);
    assert.equal(sim.writes.length, 0, "an offscreen plate does not redraw");
    assert.equal(sim.win.Plate.info().busy, true, "the current operation waits offscreen");
    sim.visible(true);
    sim.frames(300);
    assert.equal(sim.win.Plate.info().n, 1, "the operation resumes and completes when visible");

    sim.win.Plate.insert();
    sim.frames(20);
    sim.hidden(true);
    sim.writes.length = 0;
    sim.frames(60);
    assert.equal(sim.writes.length, 0, "a background tab does not redraw");
    sim.hidden(false);
    sim.frames(300);
    assert.equal(sim.win.Plate.info().n, 2, "a user operation resumes after returning to the tab");
  } finally { sim.dom.window.close(); }
});

test("reduced motion keeps the demo still while manual actions finish without spinning", () => {
  const sim = simulatedHashMap(true);
  try {
    sim.intervals.find((item) => item.delay === 900).callback();
    sim.frames(5);
    assert.equal(sim.win.Plate.info().n, 0, "automatic motion is disabled");
    sim.win.Plate.insert();
    sim.frames(2);
    assert.equal(sim.win.Plate.info().n, 1, "manual actions remain available");
    assert.doesNotMatch(sim.win.document.getElementById("plate-svg").textContent, /reading…/);
  } finally { sim.dom.window.close(); }
});

test("3D turning coalesces scene rebuilds and cancels stale turns when leaving the view", () => {
  const sim = simulatedHashMap();
  try {
    const fig = sim.win.document.getElementById("plate");
    const drawing = sim.win.document.getElementById("plate-svg");
    const initial = drawing.innerHTML;
    const nudge = () => fig.dispatchEvent(new sim.win.KeyboardEvent("keydown", { key: "ArrowRight", shiftKey: true, bubbles: true }));
    sim.win.Plate.view("3d");
    sim.writes.length = 0;
    for (let i = 0; i < 60; i++) { nudge(); sim.frames(1); }
    sim.frames(4); // flush the most recent position after the last key press
    const rebuilds = sim.writes.filter((name) => name === "mount").length;
    assert.ok(rebuilds >= 12 && rebuilds <= 22, `60 updates caused ${rebuilds} full scene rebuilds`);
    assert.notEqual(drawing.innerHTML, initial, "the bench actually turns");

    sim.visible(false);
    sim.writes.length = 0;
    nudge();
    sim.frames(10);
    assert.equal(sim.writes.filter((name) => name === "mount").length, 0, "an offscreen turn is not rebuilt");
    sim.visible(true);
    sim.frames(5);
    assert.equal(sim.writes.filter((name) => name === "mount").length, 1, "the latest turn is drawn on return");

    nudge(); // queue another view, then leave 3D before it is drawn
    sim.win.Plate.view("svg");
    const reset = drawing.innerHTML;
    sim.writes.length = 0;
    sim.frames(10);
    assert.equal(sim.writes.filter((name) => name === "mount").length, 0, "a stale turn cannot restore the 3D camera");
    assert.equal(drawing.innerHTML, reset);
  } finally { sim.dom.window.close(); }
});
