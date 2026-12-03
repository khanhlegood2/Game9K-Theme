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
