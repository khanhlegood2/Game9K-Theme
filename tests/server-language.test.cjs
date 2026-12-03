const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { LanguageProvider } = require("../src/components/i18n/LanguageProvider.tsx");
const { LanguageToggle } = require("../src/components/i18n/LanguageToggle.tsx");
const { PortalHome } = require("../src/components/PortalHome.tsx");
const { GameAtlas } = require("../src/components/GameAtlas.tsx");
const AtlasPage = require("../src/app/atlas/page.tsx").default;
const LoyaltyPage = require("../src/app/loyalty/page.tsx").default;
const StandardsPage = require("../src/app/standards/page.tsx").default;

function render(component) {
  const markup = renderToStaticMarkup(React.createElement(LanguageProvider, null, component));
  return new JSDOM(markup).window.document;
}

test("initial server markup uses Vietnamese before the language control hydrates", () => {
  const home = render(React.createElement(PortalHome));
  assert.equal(home.querySelector(".hero-art-top span").textContent, "SÂN CHƠI ĐƯỢC TUYỂN CHỌN");
  assert.equal(home.querySelector(".hero-art-copy strong").textContent, "Mở lốidiệu kỳ.");
  assert.equal(home.querySelector(".hero-gate span").textContent, "HIỂU BIẾT");
  assert.equal(home.querySelector('[data-corner="hint"]').textContent, "Nhấn, sau đó kéo ← →");
  assert.match(home.querySelector('[data-corner="readout"]').textContent, /nghiêng/);
  assert.equal(home.querySelector(".culture-k3 li").textContent, "KINETIC · HÀNH ĐỘNG");
  assert.deepEqual([...home.querySelectorAll(".nine-k-scope")].map((node) => node.textContent), ["CON NGƯỜI", "TẬP THỂ", "TƯƠNG LAI"]);
  assert.equal(home.querySelector(".catalog-count").textContent.trim(), "6 ý tưởng game");

  const atlas = render(React.createElement(AtlasPage));
  assert.match(atlas.querySelector("h1").textContent, /^Bản đồ thế giới/);
  const zones = ["Rừng Dụ ngôn", "Đồi Trí tuệ", "Cánh đồng Khám phá", "Đồng cỏ Sáng tạo", "Bến Gắn kết"];
  assert.deepEqual([...atlas.querySelectorAll(".atlas-zone-name")].map((node) => node.textContent), zones);
  assert.deepEqual([...atlas.querySelectorAll(".atlas-index-copy strong")].map((node) => node.textContent), zones);
  const loyalty = render(React.createElement(LoyaltyPage));
  assert.match(loyalty.querySelector(".loyalty-card:nth-child(2)").textContent, /HÀNH ĐỘNG/);
  const standards = render(React.createElement(StandardsPage));
  assert.equal(standards.querySelector(".standard-item:nth-child(7) h3").textContent, "Duyệt theo phiên bản");
});

test("homepage and standalone Atlas maps have separate SVG and accessibility IDs", () => {
  const doc = render(React.createElement(React.Fragment, null,
    React.createElement(GameAtlas), React.createElement(GameAtlas, { standalone: true })));
  const maps = [...doc.querySelectorAll("svg.atlas-map")];
  assert.equal(maps.length, 2);
  const ids = [...doc.querySelectorAll("[id]")].map((element) => element.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const map of maps) {
    for (const id of map.getAttribute("aria-labelledby").split(/\s+/)) {
      assert.ok(map.querySelector(`[id="${id}"]`), `missing accessible label ${id}`);
    }
    for (const element of map.querySelectorAll("[clip-path], [fill]")) {
      for (const name of ["clip-path", "fill"]) {
        const match = element.getAttribute(name)?.match(/^url\(#([^)]+)\)$/);
        if (match) assert.ok(map.querySelector(`[id="${match[1]}"]`), `missing SVG definition ${match[1]}`);
      }
    }
  }
});

test("Atlas map links have accessible labels and generous transparent hit areas", () => {
  const doc = render(React.createElement(GameAtlas, { standalone: true }));
  const links = [...doc.querySelectorAll(".atlas-map-stage .atlas-zone")];
  assert.equal(links.length, 5);
  for (const link of links) {
    assert.equal(link.namespaceURI, "http://www.w3.org/2000/svg");
    assert.match(link.getAttribute("href"), /^\/games\//);
    assert.ok(link.querySelector(".atlas-zone-name").textContent.trim());
    const hit = link.querySelector("rect");
    assert.equal(hit.getAttribute("fill"), "transparent");
    assert.equal(hit.getAttribute("aria-hidden"), "true");
    assert.ok(Number(hit.getAttribute("width")) >= 250);
    assert.ok(Number(hit.getAttribute("height")) >= 50);
  }
});

test("compact language labels keep full accessible names", () => {
  const doc = render(React.createElement(LanguageToggle));
  const buttons = [...doc.querySelectorAll(".language-toggle button")];
  assert.deepEqual(buttons.map((button) => button.getAttribute("aria-label")), ["Tiếng Việt", "English"]);
  assert.deepEqual(buttons.map((button) => button.querySelector(".language-toggle__short").textContent), ["VI", "EN"]);
  assert.deepEqual(buttons.map((button) => button.getAttribute("aria-pressed")), ["true", "false"]);
});
