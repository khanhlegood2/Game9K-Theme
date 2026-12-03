const test = require("node:test");
const assert = require("node:assert/strict");
require("./helpers/load-typescript.cjs");
const { translateText } = require("../src/i18n/translate.ts");
const { enToVi, viToEn } = require("../src/i18n/translations.ts");

test("translates in both directions while preserving whitespace and unknown text", () => {
  assert.equal(translateText("  Khám phá thư viện \n", "en"), "  Explore the library \n");
  assert.equal(translateText(" concept game", "en"), " game concepts");
  assert.equal(translateText("Explore the library", "vi"), "Khám phá thư viện");
  assert.equal(translateText("THE CURATED PLAYGROUND", "vi"), "SÂN CHƠI ĐƯỢC TUYỂN CHỌN");
  assert.equal(translateText("Unrecognised project name", "vi"), "Unrecognised project name");
});

test("context-specific labels have distinct round trips", () => {
  for (const [vi, en] of [
    ["Sổ game Game9K", "The Game Book"],
    ["Sổ trò chơi", "The game book"],
    ["Sổ game", "Game Book"],
    ["QUYẾT ĐỊNH PHÁT HÀNH", "THE RELEASE DECISION"],
    ["Quyết định phát hành", "Release decision"],
    ["KINETIC · HÀNH ĐỘNG", "KINETIC"],
    ["HÀNH ĐỘNG", "ACTION"],
    ["Duyệt theo phiên bản", "Version-based review"],
    ["Rừng Dụ ngôn", "Parable Grove"],
    ["Đồi Trí tuệ", "Wisdom Ridge"],
    ["Cánh đồng Khám phá", "Discovery Fields"],
    ["Đồng cỏ Sáng tạo", "Maker Meadow"],
    ["Bến Gắn kết", "Kindred Crossing"]
  ]) {
    assert.equal(translateText(vi, "en"), en);
    assert.equal(translateText(en, "vi"), vi);
  }
});

test("ASCII-only Vietnamese labels are not accidentally reversed", () => {
  assert.equal(translateText("Khu studio", "vi"), "Khu studio");
  assert.equal(translateText("Khu studio", "en"), "Studio yard");
  assert.equal(translateText("Studio yard", "vi"), "Khu studio");
  assert.equal(translateText("Studio yard", "en"), "Studio yard");
  for (const [source, vietnamese] of Object.entries(enToVi)) {
    if (source !== vietnamese) assert.notEqual(viToEn[source], vietnamese, `ambiguous reverse pair: ${source}`);
  }
});

test("punctuation does not make an English source a reversed translation", () => {
  for (const [en, vi] of [
    ["Press, then pull ← →", "Nhấn, sau đó kéo ← →"],
    ["Concept only · No release approval", "Chỉ là concept · Chưa phê duyệt phát hành"],
    ["Draft · Not reviewed", "Bản nháp · Chưa review"],
    ["Concept map · Editorial taxonomy, not a geographic map", "Bản đồ concept · Phân loại biên tập, không phải bản đồ địa lý"]
  ]) {
    assert.equal(translateText(en, "en"), en);
    assert.equal(translateText(en, "vi"), vi);
    assert.equal(translateText(vi, "en"), en);
  }
});
