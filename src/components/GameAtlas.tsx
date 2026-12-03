import Link from "next/link";
import { AtlasMagnifier } from "@/components/AtlasMagnifier";

function contourPath(index: number, variant: number) {
  const points: string[] = [];
  for (let x = -30; x <= 1430; x += 28) {
    const y =
      42 + index * 28 +
      18 * Math.sin(x / 118 + index * 0.34 + variant) +
      9 * Math.sin(x / 57 - index * 0.21 + variant * 0.7) +
      5 * Math.cos(x / 205 + index * 0.18);
    points.push((x === -30 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1));
  }
  return points.join(" ");
}

const zones = [
  { name: "Rừng Dụ ngôn", sub: "Kinh Thánh & dụ ngôn", href: "/games/parable-path", mark: "circle" },
  { name: "Đồi Trí tuệ", sub: "Tư duy & giải đố", href: "/games/wisdom-workshop", mark: "triangle" },
  { name: "Cánh đồng Khám phá", sub: "Khoa học & khám phá", href: "/games/seed-and-seasons", mark: "diamond" },
  { name: "Đồng cỏ Sáng tạo", sub: "Sáng tạo & ngôn ngữ", href: "/games/word-builders", mark: "circle" },
  { name: "Bến Gắn kết", sub: "Kỹ năng sống & hợp tác", href: "/games/kindred-quest", mark: "diamond" }
];

export function GameAtlas({ standalone = false }: { standalone?: boolean }) {
  // The homepage can remain mounted while the standalone Atlas is displayed.
  // Give each map its own SVG definitions and accessible title/description.
  const id = (name: string) => `${standalone ? "atlas" : "home-atlas"}-${name}`;

  return (
    <section className="atlas-section">
      <div className="container">
        {!standalone && (
          <div className="section-heading section-heading-row atlas-heading">
            <div>
              <p className="section-kicker">BẢN ĐỒ TRÒ CHƠI GAME9K</p>
              <h2>Một bản đồ.<br/>Nhiều con đường tốt.</h2>
            </div>
            <p className="section-intro">Khám phá những vùng trải nghiệm của Game9K. Mỗi khu vực đại diện cho một hướng học hỏi; mọi trò chơi đều đi qua cổng tuyển chọn trước khi vào thư viện.</p>
          </div>
        )}

        <figure className="atlas-figure">
          <AtlasMagnifier>
          <div className="atlas-map-stage" tabIndex={0} role="region" aria-label="Bản đồ tương tác Game9K. Có thể cuộn ngang để xem toàn bộ bản đồ.">
            <svg className="atlas-map" viewBox="0 0 1400 780" role="group" aria-labelledby={`${id("title")} ${id("desc")}`}>
              <title id={id("title")}>Game9K Play Atlas — bản đồ các vùng trải nghiệm game</title>
              <desc id={id("desc")}>Bản đồ địa hình cách điệu với năm vùng game, ranh giới kiểm duyệt Game9K, cổng review và con đường từ khu studio đến thư viện game được tuyển chọn.</desc>
              <defs>
                <clipPath id={id("land-clip")}>
                  <path d="M220 198 L575 112 L1038 151 L1246 344 L1160 599 L770 706 L337 660 L170 444 Z"/>
                </clipPath>
                <pattern id={id("yard-hatch")} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
                  <path d="M0 0 V10" stroke="var(--atlas-yard-line)" strokeWidth="1"/>
                </pattern>
                <pattern id={id("water-pattern")} width="22" height="12" patternUnits="userSpaceOnUse">
                  <path d="M0 6 Q5 1 11 6 T22 6" fill="none" stroke="var(--atlas-water)" strokeWidth="1" opacity=".42"/>
                </pattern>
              </defs>

              <rect x="0" y="0" width="1400" height="780" fill="var(--atlas-paper)"/>
              <g className="atlas-contours" aria-hidden="true">
                {Array.from({ length: 27 }, (_, i) => <path key={"north-"+i} d={contourPath(i, 0)} className={i % 5 === 0 ? "atlas-contour atlas-contour-major" : "atlas-contour"}/>)}
                {Array.from({ length: 13 }, (_, i) => {
                  const x = 20 + i * 116;
                  return <path key={"fold-"+i} className="atlas-contour atlas-contour-cross" d={"M"+x+" -30 C"+(x-86)+" 190 "+(x+102)+" 420 "+(x-10)+" 810"}/>;
                })}
              </g>

              <path className="atlas-water-bank" d="M34 735 C200 674 302 754 476 714 S770 691 924 735 S1180 757 1370 698" fill="none"/>
              <path d="M34 735 C200 674 302 754 476 714 S770 691 924 735 S1180 757 1370 698 L1370 780 L34 780 Z" fill={`url(#${id("water-pattern")})`} opacity=".45"/>

              <path className="atlas-land-fill" d="M220 198 L575 112 L1038 151 L1246 344 L1160 599 L770 706 L337 660 L170 444 Z"/>
              <g clipPath={`url(#${id("land-clip")})`} className="atlas-land-contours" aria-hidden="true">
                {Array.from({ length: 24 }, (_, i) => <path key={"field-"+i} d={contourPath(i, 1.8)} className={i % 6 === 0 ? "atlas-contour atlas-contour-major" : "atlas-contour"}/>)}
              </g>

              <g className="atlas-fences" aria-hidden="true">
                <path d="M220 198 L490 335 L590 112" />
                <path d="M490 335 L780 288 L1038 151" />
                <path d="M780 288 L1008 378 L1246 344" />
                <path d="M170 444 L490 335 L590 512 L474 646" />
                <path d="M490 335 L780 288 L1008 378 L930 592 L590 512" />
                <path d="M1008 378 L1246 344 L1160 599 L930 592" />
                <path d="M590 512 L930 592 L770 706" />
              </g>

              {/* Transparent hit areas make each two-line map label easier to select. */}
              <g className="atlas-zone-labels">
                <Link href="/games/parable-path" className="atlas-zone atlas-zone-parable">
                  <rect x="336" y="230" width="260" height="56" fill="transparent" aria-hidden="true"/>
                  <text x="342" y="254" className="atlas-zone-name">{zones[0].name}</text>
                  <text x="342" y="278" className="atlas-zone-sub">Kinh Thánh &amp; dụ ngôn</text>
                </Link>
                <Link href="/games/wisdom-workshop" className="atlas-zone atlas-zone-wisdom">
                  <rect x="705" y="198" width="260" height="56" fill="transparent" aria-hidden="true"/>
                  <text x="711" y="222" className="atlas-zone-name">{zones[1].name}</text>
                  <text x="711" y="246" className="atlas-zone-sub">Tư duy &amp; giải đố</text>
                </Link>
                <Link href="/games/seed-and-seasons" className="atlas-zone atlas-zone-discovery">
                  <rect x="914" y="267" width="260" height="56" fill="transparent" aria-hidden="true"/>
                  <text x="920" y="291" className="atlas-zone-name">{zones[2].name}</text>
                  <text x="920" y="315" className="atlas-zone-sub">Khoa học &amp; khám phá</text>
                </Link>
                <Link href="/games/word-builders" className="atlas-zone atlas-zone-maker">
                  <rect x="784" y="475" width="260" height="56" fill="transparent" aria-hidden="true"/>
                  <text x="790" y="499" className="atlas-zone-name">{zones[3].name}</text>
                  <text x="790" y="523" className="atlas-zone-sub">Sáng tạo &amp; ngôn ngữ</text>
                </Link>
                <Link href="/games/kindred-quest" className="atlas-zone atlas-zone-kindred">
                  <rect x="336" y="532" width="260" height="56" fill="transparent" aria-hidden="true"/>
                  <text x="342" y="556" className="atlas-zone-name">{zones[4].name}</text>
                  <text x="342" y="580" className="atlas-zone-sub">Kỹ năng sống &amp; hợp tác</text>
                </Link>
              </g>

              <path className="atlas-boundary" d="M220 198 L575 112 L1038 151 L1246 344 L1160 599 L770 706 L337 660 L170 444 Z"/>
              <path className="atlas-boundary-inner" d="M230 207 L580 123 L1028 161 L1233 348 L1149 588 L768 693 L346 649 L184 441 Z"/>

              <g className="atlas-studio-route">
                <path className="atlas-route-halo" d="M1284 650 C1264 581 1215 550 1170 508 S1090 430 1010 408 S806 360 650 354 S417 385 196 435"/>
                <path className="atlas-route" d="M1284 650 C1264 581 1215 550 1170 508 S1090 430 1010 408 S806 360 650 354 S417 385 196 435"/>
                <circle cx="1284" cy="650" r="9" className="atlas-route-start"/>
                <circle cx="196" cy="435" r="9" className="atlas-route-end"/>
              </g>

              <g className="atlas-pins">
                <Link href="/games/parable-path" className="atlas-pin atlas-pin-featured" aria-label="Mở game concept Parable Path">
                  <circle cx="360" cy="354" r="17"/>
                  <circle cx="360" cy="354" r="5" className="atlas-pin-core"/>
                </Link>
                <Link href="/games/wisdom-workshop" className="atlas-pin atlas-pin-triangle" aria-label="Mở game concept Wisdom Workshop">
                  <circle cx="748" cy="322" r="17"/>
                  <path d="M748 312 L758 330 L738 330 Z"/>
                </Link>
                <Link href="/games/seed-and-seasons" className="atlas-pin atlas-pin-diamond" aria-label="Mở game concept Seed and Seasons">
                  <circle cx="1091" cy="398" r="17"/>
                  <path d="M1091 388 L1101 398 L1091 408 L1081 398 Z"/>
                </Link>
                <Link href="/games/word-builders" className="atlas-pin atlas-pin-small" aria-label="Mở game concept Wordbuilders">
                  <circle cx="858" cy="591" r="15"/>
                  <circle cx="858" cy="591" r="4" className="atlas-pin-core"/>
                </Link>
                <Link href="/games/kindred-quest" className="atlas-pin atlas-pin-diamond" aria-label="Mở game concept Kindred Quest">
                  <circle cx="407" cy="615" r="15"/>
                  <path d="M407 606 L416 615 L407 624 L398 615 Z"/>
                </Link>
              </g>

              <g className="atlas-gate">
                <path d="M170 444 L202 430 M170 444 L202 458" />
                <path d="M172 438 L196 450 M172 450 L196 438" />
                <text x="92" y="413" className="atlas-map-label">Cổng review</text>
                <text x="92" y="430" className="atlas-map-small">Nội dung, độ tuổi và an toàn</text>
              </g>

              <g className="atlas-yard">
                <path d="M1175 625 L1328 612 L1352 704 L1194 718 Z" className="atlas-yard-boundary"/>
                <path d="M1183 632 L1320 621 L1341 697 L1201 708 Z" fill={`url(#${id("yard-hatch")})`} opacity=".55"/>
                <path d="M1200 640 L1260 635 L1267 665 L1207 670 Z M1280 633 L1317 630 L1324 664 L1287 668 Z" className="atlas-yard-buildings"/>
                <circle cx="1284" cy="650" r="15" className="atlas-yard-pin"/>
                <path d="M1278 650 L1290 650 M1284 644 L1284 656" className="atlas-yard-cross"/>
                <text x="1212" y="746" className="atlas-map-label">Khu studio</text>
                <text x="1212" y="763" className="atlas-map-small">Gửi một game version</text>
              </g>

              <g className="atlas-map-annotations">
                <text x="660" y="408" className="atlas-library-label">Vùng game được tuyển chọn</text>
                <text x="660" y="429" className="atlas-library-sub">Thư viện có định hướng biên tập</text>
                <path d="M620 390 L650 390" className="atlas-annotation-rule"/>
                <text x="34" y="42" className="atlas-map-small atlas-sheet-code">Game9K / Tờ bản đồ 001</text>
                <text x="1366" y="42" textAnchor="end" className="atlas-map-small atlas-sheet-code">Chơi có mục đích</text>
                <path d="M1308 88 L1360 88 M1334 62 L1334 114" className="atlas-north-mark"/>
                <text x="1334" y="52" textAnchor="middle" className="atlas-map-small">N</text>
              </g>
            </svg>
          </div>
          </AtlasMagnifier>
          <figcaption className="atlas-caption">
            <span>Game9K Play Atlas / 001</span>
            <span>Bản đồ concept · Phân loại biên tập, không phải bản đồ địa lý</span>
          </figcaption>
        </figure>

        <div className="atlas-legend">
          <span><i className="legend-boundary"/> Ranh giới tuyển chọn Game9K</span>
          <span><i className="legend-fence"/> Các vùng nội dung</span>
          <span><i className="legend-route"/> Lộ trình studio → review → thư viện</span>
          <span><i className="legend-pin"/> Game concept / điểm khám phá</span>
        </div>

        <div className="atlas-zone-index">
          {zones.map((zone, index) => (
            <Link href={zone.href} className="atlas-zone-index-item" key={zone.name}>
              <span className={"atlas-index-mark atlas-index-mark-"+zone.mark}>{String(index+1).padStart(2,"0")}</span>
              <span className="atlas-index-copy"><strong>{zone.name}</strong><small>{zone.sub}</small></span>
              <span className="atlas-index-arrow">↗</span>
            </Link>
          ))}
        </div>

        <div className="atlas-process">
          <div><span>01 / STUDIO</span><strong>Gửi phiên bản</strong><p>Studio gửi concept và build cụ thể.</p></div>
          <div><span>02 / Cổng review</span><strong>Sàng lọc cẩn trọng</strong><p>Kiểm tra nội dung, tuổi phù hợp và an toàn.</p></div>
          <div><span>03 / THƯ VIỆN GAME</span><strong>Phát hành có mục đích</strong><p>Chỉ phiên bản đạt chuẩn mới vào thư viện.</p></div>
        </div>
      </div>
    </section>
  );
}