const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const script = fs.readFileSync(path.join(__dirname, "../public/i18n/illustrations.js"), "utf8");

test("embedded illustrations follow their parent without changing user or example data", async () => {
  const dom = new JSDOM('<!doctype html><iframe></iframe>', { url: "https://game9k.example/", runScripts: "outside-only", pretendToBeVisual: true });
  const child = dom.window.document.querySelector("iframe").contentWindow;
  const doc = child.document;
  doc.open();
  doc.write(`<!doctype html><html lang="en"><head><title>Push button</title></head><body>
    <div id="stage" aria-label="Push button: press and hold the figure, or hold Space, to close the circuit and light the bulb"></div>
    <span id="readout" data-readout>open · 0 A</span><span id="hint">Press and hold</span>
    <svg><text data-part="text">Ignite</text><text>cat</text></svg>
    <div id="inspector"></div><script type="text/plain" id="code">Ignite</script>
  </body></html>`);
  doc.close();
  child.eval(script);
  // The portal's default is visible even if its React bundle has not hydrated yet.
  assert.equal(doc.documentElement.lang, "vi");
  assert.equal(doc.getElementById("hint").textContent, "Nhấn và giữ");
  const send = (language, source = dom.window) => child.dispatchEvent(new child.MessageEvent("message", {
    data: { type: "game9k:language", language }, source
  }));
  const readout = doc.getElementById("readout");
  const stage = doc.getElementById("stage");
  child.game9kIllustration.setText(readout, "open · 0 A");
  child.game9kIllustration.setAttribute(stage, "aria-valuetext", "block 1 · reads 18.0 px");
  send("vi");
  assert.equal(doc.documentElement.lang, "vi");
  assert.equal(doc.title, "Nút nhấn");
  assert.equal(doc.getElementById("hint").textContent, "Nhấn và giữ");
  assert.match(stage.getAttribute("aria-label"), /^Nút nhấn/);
  assert.equal(stage.getAttribute("aria-valuetext"), "khối 1 · đo 18.0 px");
  assert.equal(readout.textContent, "mở · 0 A");
  assert.equal(doc.querySelector('[data-part="text"]').textContent, "Ignite");
  assert.equal(doc.querySelectorAll("svg text")[1].textContent, "cat");
  assert.equal(doc.getElementById("code").textContent, "Ignite");

  doc.getElementById("inspector").innerHTML = '<b>Right atrium</b><p>A small primer pump. It fills while the ventricle squeezes, then tops the ventricle up with a short kick.</p><span>Part 2 of 12</span>';
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(doc.querySelector("#inspector b").textContent, "Tâm nhĩ phải");
  assert.equal(doc.querySelector("#inspector span").textContent, "Bộ phận 2 / 12");
  child.game9kIllustration.setText(readout, "closed · 1.5 V · 0.30 A");
  assert.equal(readout.textContent, "đóng · 1.5 V · 0.30 A");
  send("en", child); // A frame other than the parent must not control the language.
  assert.equal(doc.documentElement.lang, "vi");
  send("en");
  assert.equal(doc.title, "Push button");
  assert.equal(readout.textContent, "closed · 1.5 V · 0.30 A");
  assert.equal(stage.getAttribute("aria-valuetext"), "block 1 · reads 18.0 px");
  assert.equal(doc.querySelector("#inspector b").textContent, "Right atrium");
  dom.window.close();
});

test("the ripple tank touch hint translates even when its simulation changes it after load", async () => {
  const dom = new JSDOM('<!doctype html><iframe></iframe>', { url: "https://game9k.example/", runScripts: "outside-only", pretendToBeVisual: true });
  const child = dom.window.document.querySelector("iframe").contentWindow;
  const doc = child.document;
  try {
    doc.open();
    doc.write('<!doctype html><html lang="en"><body><span data-corner="hint">Move across for f · up and down for spacing</span></body></html>');
    doc.close();
    child.eval(script);
    const hint = doc.querySelector('[data-corner="hint"]');
    hint.textContent = "Tap to set f and spacing · drag across for f";
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(hint.textContent, "Chạm để chỉnh tần số và khoảng cách · kéo ngang để chỉnh tần số");
    const send = (language) => child.dispatchEvent(new child.MessageEvent("message", {
      data: { type: "game9k:language", language }, source: dom.window
    }));
    send("en");
    assert.equal(hint.textContent, "Tap to set f and spacing · drag across for f");
    send("vi");
    assert.equal(hint.textContent, "Chạm để chỉnh tần số và khoảng cách · kéo ngang để chỉnh tần số");
  } finally { dom.window.close(); }
});

test("Folio live readouts translate and preserve example values in both languages", async () => {
  const fixtures = [
    {
      model: "heart",
      readout: '72 bpm · <b>ejection</b>',
      live: 'pressure <b>7.8</b> mmHg · volume 52 mL',
      viReadout: "72 nhịp/phút · tống máu",
      viLive: "áp suất 7.8 mmHg · thể tích 52 mL"
    },
    {
      model: "grid",
      readout: '<b>49.98 Hz</b> · 61.8 MW · loss 0.68 MW',
      live: 'mechanical power <b>61.8</b> MW · valve 41 % open',
      viReadout: "49.98 Hz · 61.8 MW · tổn hao 0.68 MW",
      viLive: "công suất cơ học 61.8 MW · van 41 % mở"
    },
    {
      model: "hashmap",
      readout: "Chaining · 0/4 · α 0.00",
      live: 'next <b translate="no">auto</b> · 2 waiting',
      viReadout: "Tạo chuỗi · 0/4 · α 0.00",
      viLive: "tiếp theo auto · 2 đang chờ"
    },
    {
      model: "attention",
      readout: '<span translate="no">open</span> → <b translate="no">cat 0.82</b> · head I',
      live: 'query <b translate="no">open</b> · q = [3.0, 2.4]',
      viReadout: "open → cat 0.82 · đầu I",
      viLive: "truy vấn open · q = [3.0, 2.4]"
    }
  ];

  for (const item of fixtures) {
    const dom = new JSDOM('<!doctype html><iframe></iframe>', { url: "https://game9k.example/", runScripts: "outside-only", pretendToBeVisual: true });
    const child = dom.window.document.querySelector("iframe").contentWindow;
    const doc = child.document;
    try {
      doc.open();
      doc.write(`<!doctype html><html><head><meta name="game9k-folio" content="${item.model}"></head><body><div id="readout">${item.readout}</div><div class="inspect-live">${item.live}</div></body></html>`);
      doc.close();
      child.eval(script);
      const readout = doc.getElementById("readout");
      const live = doc.querySelector(".inspect-live");
      assert.equal(readout.textContent, item.viReadout, item.model);
      assert.equal(live.textContent, item.viLive, item.model);

      live.innerHTML = item.live; // The simulation replaces this HTML during animation.
      await new Promise((resolve) => setTimeout(resolve, 0));
      assert.equal(live.textContent, item.viLive, item.model);
      child.dispatchEvent(new child.MessageEvent("message", { data: { type: "game9k:language", language: "en" }, source: dom.window }));
      const original = doc.createElement("div");
      original.innerHTML = item.readout;
      assert.equal(readout.textContent, original.textContent, item.model);
      original.innerHTML = item.live;
      assert.equal(live.textContent, original.textContent, item.model);

      // A new simulation value rendered while English is selected must still
      // translate when switching back, and subsequent updates must stay in Vietnamese.
      const changedLive = item.live.replace(/\d/, "9");
      live.innerHTML = changedLive;
      original.innerHTML = changedLive;
      assert.equal(live.textContent, original.textContent, item.model);
      child.dispatchEvent(new child.MessageEvent("message", { data: { type: "game9k:language", language: "vi" }, source: dom.window }));
      assert.equal(live.textContent, item.viLive.replace(/\d/, "9"), item.model);
      live.innerHTML = item.live;
      await new Promise((resolve) => setTimeout(resolve, 0));
      assert.equal(live.textContent, item.viLive, item.model);
    } finally { dom.window.close(); }
  }
});

test("standalone illustrations retain their original English", () => {
  const dom = new JSDOM('<!doctype html><html lang="en"><body><span>Press and hold</span></body></html>', {
    url: "https://game9k.example/anatomy/push-button.html",
    runScripts: "outside-only",
    pretendToBeVisual: true
  });
  try {
    dom.window.eval(script);
    assert.equal(dom.window.document.documentElement.lang, "en");
    assert.equal(dom.window.document.querySelector("span").textContent, "Press and hold");
  } finally { dom.window.close(); }
});

test("hash map SVG labels translate on redraw and switch back without changing example keys", () => {
  const dom = new JSDOM('<!doctype html><iframe></iframe>', { url: "https://game9k.example/", runScripts: "outside-only", pretendToBeVisual: true });
  const child = dom.window.document.querySelector("iframe").contentWindow;
  const doc = child.document;
  try {
    doc.open();
    doc.write('<!doctype html><html><head><meta name="game9k-folio" content="hashmap"></head><body><svg id="scene"></svg></body></html>');
    doc.close();
    const html = fs.readFileSync(path.join(__dirname, "../public/folio/hashmap.html"), "utf8");
    const kit = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]).find((source) => source.includes("/* Folio kit:"));
    assert.ok(kit);
    child.eval(kit);
    child.eval(script);
    const send = (language) => child.dispatchEvent(new child.MessageEvent("message", {
      data: { type: "game9k:language", language }, source: dom.window
    }));
    const scene = doc.getElementById("scene");
    const cam = { view: [0, 0, 1], p: (v) => [v[0], v[1]] };
    const render = (source, i18n = true) => child.Folio.faceText(cam, [0, 0, 0], [1, 0, 0], [0, 1, 0], source, 5, { cull: false, i18n });

    scene.innerHTML = render("SLOT 2") + render("reading…") + render("& 3 → slot 2") + render("pear", false);
    assert.deepEqual([...scene.querySelectorAll("text")].map((element) => element.textContent), ["Ô 2", "đang đọc…", "& 3 → ô 2", "pear"]);
    assert.equal(scene.querySelectorAll("text")[2].getAttribute("data-i18n-source"), "& 3 → slot 2");
    assert.equal(child.game9kIllustration.translate("Look up the key in slot 2"), "Tra khóa trong ô 2");
    send("en");
    assert.deepEqual([...scene.querySelectorAll("text")].map((element) => element.textContent), ["SLOT 2", "reading…", "& 3 → slot 2", "pear"]);

    // An English redraw must still be switchable, as must a Vietnamese redraw.
    scene.innerHTML = render("PARK") + render("SLOT = h & (m − 1)") + render("fig", false);
    assert.deepEqual([...scene.querySelectorAll("text")].map((element) => element.textContent), ["PARK", "SLOT = h & (m − 1)", "fig"]);
    send("vi");
    assert.deepEqual([...scene.querySelectorAll("text")].map((element) => element.textContent), ["DỪNG", "Ô = h & (m − 1)", "fig"]);
    scene.innerHTML = render("SLOT 7") + render("date", false);
    assert.deepEqual([...scene.querySelectorAll("text")].map((element) => element.textContent), ["Ô 7", "date"]);
    send("en");
    assert.deepEqual([...scene.querySelectorAll("text")].map((element) => element.textContent), ["SLOT 7", "date"]);
  } finally { dom.window.close(); }
});

test("Folio labels recreated by 3D views retain their original language source", () => {
  const fixtures = [
    ["heart", "CONTRACTILITY", "SỨC CO BÓP", "MR"],
    ["grid", "FOLIO · PLATE III · THE GRID SEEN FROM BEHIND", "FOLIO · TẤM III · LƯỚI ĐIỆN NHÌN TỪ PHÍA SAU", "50 Hz"],
    ["attention", "MASK", "MẶT NẠ", "open"]
  ];
  for (const [name, source, vietnamese, sample] of fixtures) {
    const dom = new JSDOM('<!doctype html><iframe></iframe>', { url: "https://game9k.example/", runScripts: "outside-only", pretendToBeVisual: true });
    const child = dom.window.document.querySelector("iframe").contentWindow;
    const doc = child.document;
    try {
      doc.open();
      doc.write(`<!doctype html><html><head><meta name="game9k-folio" content="${name}"></head><body><svg id="scene"></svg></body></html>`);
      doc.close();
      const html = fs.readFileSync(path.join(__dirname, `../public/folio/${name}.html`), "utf8");
      const kit = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]).find((item) => item.includes("/* Folio kit:"));
      assert.ok(kit, name);
      child.eval(kit); child.eval(script);
      const cam = { view: [0, 0, 1], p: (v) => [v[0], v[1]] };
      const render = (text, i18n) => child.Folio.faceText(cam, [0, 0, 0], [1, 0, 0], [0, 1, 0], text, 5, { cull: false, i18n });
      const scene = doc.getElementById("scene");
      scene.innerHTML = render(source, true) + render(sample, false);
      assert.deepEqual([...scene.querySelectorAll("text")].map((node) => node.textContent), [vietnamese, sample], name);
      child.dispatchEvent(new child.MessageEvent("message", { data: { type: "game9k:language", language: "en" }, source: dom.window }));
      assert.deepEqual([...scene.querySelectorAll("text")].map((node) => node.textContent), [source, sample], name);
      child.dispatchEvent(new child.MessageEvent("message", { data: { type: "game9k:language", language: "vi" }, source: dom.window }));
      assert.deepEqual([...scene.querySelectorAll("text")].map((node) => node.textContent), [vietnamese, sample], name);
      if (name === "attention") assert.equal(child.game9kIllustration.translate("Make “open” the query"), "Đặt “open” làm truy vấn");
    } finally { dom.window.close(); }
  }
});
