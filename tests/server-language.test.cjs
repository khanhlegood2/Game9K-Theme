const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
require("./helpers/load-typescript.cjs");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { LanguageProvider } = require("../src/components/i18n/LanguageProvider.tsx");
const { PortalHome } = require("../src/components/PortalHome.tsx");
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
  const loyalty = render(React.createElement(LoyaltyPage));
  assert.match(loyalty.querySelector(".loyalty-card:nth-child(2)").textContent, /HÀNH ĐỘNG/);
  const standards = render(React.createElement(StandardsPage));
  assert.equal(standards.querySelector(".standard-item:nth-child(7) h3").textContent, "Duyệt theo phiên bản");
});
