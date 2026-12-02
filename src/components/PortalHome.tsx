"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, games } from "@/lib/catalog";
import { GameCard } from "@/components/GameCard";
import { GameAtlas } from "@/components/GameAtlas";
import { GameBook } from "@/components/GameBook";
import { GameDay } from "@/components/GameDay";
import { GameInspection } from "@/components/GameInspection";

export function PortalHome() {
  const [active, setActive] = useState<string>("Tất cả");
  const visible = useMemo(
    () => active === "Tất cả" ? games : games.filter((game) => game.category === active),
    [active]
  );
  const featured = games.find((game) => game.featured)!;

  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="kicker-line" /> Một thế giới game có chủ đích</p>
            <h1>Chơi để<br/><em>trưởng thành.</em></h1>
            <p className="hero-lead">Những trò chơi được tuyển chọn để khơi mở trí tò mò, nuôi dưỡng nhân cách và giúp mỗi người khám phá điều tốt đẹp.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#game-library">Khám phá thư viện <span>↘</span></Link>
              <Link className="text-link" href="/standards">Tìm hiểu chuẩn Game9K <span>↗</span></Link>
            </div>
            <div className="hero-note"><span className="seal">9K</span><span>Không phải mọi game đều được đưa lên.<br/><strong>Mỗi game đều cần có lý do để tồn tại.</strong></span></div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art-top"><span>THE CURATED PLAYGROUND</span><span>VOL. 01 / 9K</span></div>
            <div className="hero-art">
              <div className="hero-sun" />
              <div className="hero-hill hill-back" />
              <div className="hero-hill hill-front" />
              <div className="hero-path" />
              <div className="hero-gate"><span>KNOW</span><span>CREATE</span><span>DISCOVER</span></div>
              <div className="hero-anatomy-float" aria-label="Mô hình Arcade Cabinet tương tác từ Anatomy">
                <div className="hero-anatomy-float__head">
                  <span>OBJECT STUDY / 01</span>
                  <strong>ARCADE CABINET</strong>
                </div>
                <iframe
                  src="/anatomy/arcade-cabinet.html"
                  title="Arcade cabinet — interactive Anatomy illustration"
                  loading="lazy"
                  sandbox="allow-scripts"
                  referrerPolicy="no-referrer"
                />
                <div className="hero-anatomy-float__foot"><span>MECHANISM / INTERACTIVE</span><a href="https://github.com/khanhlegood2/anatomy/tree/main/examples/arcade-cabinet" target="_blank" rel="noreferrer">ANATOMY ↗</a></div>
              </div>
              <div className="hero-art-copy"><span>LEARN THROUGH PLAY</span><strong>Make room<br/>for wonder.</strong></div>
              <div className="hero-coordinate">9K — 01<br/>A BETTER KIND OF PLAY</div>
            </div>
            <div className="hero-art-bottom"><span>Selected with care</span><span>Built to help people grow ↗</span></div>
          </div>
        </div>
      </section>

      <section className="principle-strip">
        <div className="container principle-inner">
          <span className="principle-label">OUR PROMISE</span>
          <p>Chất lượng được chọn lọc. Sự sáng tạo được tôn trọng. <strong>Con người được đặt ở trung tâm.</strong></p>
          <Link href="/standards" aria-label="Xem tiêu chuẩn tuyển chọn">↗</Link>
        </div>
      </section>

      <nav className="portal-section-index" aria-label="Khám phá các phần của Game9K">
        <div className="container portal-section-index__inner">
          <span className="portal-section-index__label">THE GAME9K FIELD GUIDE</span>
          <a href="#book"><span className="num">01</span> The Game Book <span aria-hidden="true">↘</span></a>
          <a href="#day"><span className="num">02</span> A Day at Game9K <span aria-hidden="true">↘</span></a>
          <a href="#inspection"><span className="num">03</span> Game Inspection <span aria-hidden="true">↘</span></a>
        </div>
      </nav>

      <section className="section container" id="game-library">
        <div className="section-heading section-heading-row">
          <div><p className="section-kicker">THE GAME LIBRARY</p><h2>Mỗi cuộc chơi<br/>mở ra điều mới.</h2></div>
          <p className="section-intro">Một thư viện được biên tập, không phải một dòng nội dung vô tận. Game9K chọn game dựa trên mục đích học hỏi, độ phù hợp và trải nghiệm lành mạnh.</p>
        </div>
        <div className="catalog-toolbar">
          <div className="category-tabs" role="group" aria-label="Lọc theo chủ đề">
            {categories.map((category) => (
              <button key={category} type="button" className={active === category ? "filter-chip is-active" : "filter-chip"} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>
            ))}
          </div>
          <span className="catalog-count">{visible.length} concept game</span>
        </div>
        <div className="game-grid">
          {visible.map((game) => <GameCard game={game} key={game.slug}/>)}
        </div>
        <p className="prototype-note">Các tựa game hiện là concept minh hoạ cho trải nghiệm và tiêu chuẩn tuyển chọn, chưa phải game đã phát hành.</p>
      </section>

      <GameAtlas />
      <GameBook />

      <section className="featured-section">
        <div className="container featured-grid">
          <div className="featured-art art-parable">
            <span className="featured-stamp">9K<br/>STORY<br/>LAB</span>
            <span className="featured-star">✳</span>
            <div className="featured-art-title">The path<br/>of mercy.</div>
            <span className="featured-art-bottom">A CONCEPT INSPIRED BY PARABLES</span>
          </div>
          <div className="featured-copy">
            <p className="section-kicker">A STORY WORTH PLAYING</p>
            <h2>Câu chuyện<br/>ở lại cùng ta.</h2>
            <p>Những câu chuyện có thể trở thành một hành trình tương tác. Người chơi không chỉ đọc điều gì đã xảy ra, mà còn khám phá lựa chọn, hệ quả và bài học đằng sau câu chuyện.</p>
            <div className="featured-detail"><span>ĐỊNH DẠNG</span><strong>Phiêu lưu kể chuyện · Giải đố</strong></div>
            <div className="featured-detail"><span>TRỤC GIÁ TRỊ</span><strong>Lòng trắc ẩn · Tha thứ · Khiêm nhường</strong></div>
            <Link className="button button-dark" href={"/games/" + featured.slug}>Khám phá concept <span>↗</span></Link>
          </div>
        </div>
      </section>

      <GameDay />

      <section className="section container ninek-section" id="culture" aria-labelledby="culture-title">
        <div className="section-heading section-heading-row">
          <div>
            <p className="section-kicker">GAME9K CULTURAL PHILOSOPHY</p>
            <h2 id="culture-title">Sơ đồ triết lý<br/>văn hóa GAME9K.</h2>
          </div>
          <p className="section-intro">Ba tầng phát triển kết nối thành một triết lý chung: bắt đầu từ con người, lớn lên trong tập thể và cùng kiến tạo tương lai.</p>
        </div>
        <div className="nine-k-flow culture-9k-diagram" aria-label="Ba tầng triết lý văn hóa Game9K">
          <article className="nine-k-card culture-tier culture-k1" aria-labelledby="culture-k1">
            <h3 id="culture-k1">K1 · KNOW</h3>
            <ul className="nine-k-words">
              <li>KNOWLEDGE</li>
              <li>KREATIVITY</li>
              <li>KURIOSITY</li>
            </ul>
            <p className="nine-k-scope"><strong>INDIVIDUAL</strong><span>· Con người</span></p>
          </article>
          <div className="nine-k-flow-arrow" aria-hidden="true">↓</div>
          <article className="nine-k-card culture-tier culture-k2" aria-labelledby="culture-k2">
            <h3 id="culture-k2">K2 · KINSHIP</h3>
            <ul className="nine-k-words">
              <li>KINDNESS</li>
              <li>KEEP PROMISES</li>
              <li>KAIZEN</li>
            </ul>
            <p className="nine-k-scope"><strong>TEAM</strong><span>· Tập thể</span></p>
          </article>
          <div className="nine-k-flow-arrow" aria-hidden="true">↓</div>
          <article className="nine-k-card culture-tier culture-k3" aria-labelledby="culture-k3">
            <h3 id="culture-k3">K3 · CREATE</h3>
            <ul className="nine-k-words">
              <li>KINETIC</li>
              <li>KATALYST</li>
              <li>KINGDOM</li>
            </ul>
            <p className="nine-k-scope"><strong>FUTURE</strong><span>· Tương lai</span></p>
          </article>
        </div>
        <div className="flow-footer"><span>INDIVIDUAL → TEAM → FUTURE</span><Link className="text-link" href="/loyalty">Khám phá hành trình 9K ↗</Link></div>
      </section>

      <GameInspection />

      <section className="launchpad-band">
        <div className="container launchpad-band-inner">
          <div><p className="section-kicker">GAME9K LAUNCHPAD</p><h2>Ý tưởng tốt<br/>xứng đáng được<br/><em>trao cơ hội.</em></h2></div>
          <div className="launchpad-band-copy"><p>Đồng hành cùng studio để biến những ý tưởng game giáo dục thành sản phẩm có ích. Mỗi vòng phát triển gắn với một phiên bản cụ thể, mục tiêu rõ ràng và cột mốc có thể kiểm chứng.</p><Link className="button button-primary" href="/launchpad">Khám phá Launchpad <span>↗</span></Link><span className="launchpad-small">Chưa mở vòng gọi vốn công khai. Đây là mô hình sản phẩm đề xuất.</span></div>
          <div className="launchpad-mark">9K<span>↗</span></div>
        </div>
      </section>
      <section className="container closing-note">
        <p className="section-kicker">PLAY WITH PURPOSE</p>
        <h2>Chọn điều mình<br/>muốn nuôi dưỡng.</h2>
        <p>Một cuộc chơi tốt không chỉ làm ta quên thời gian. Nó để lại điều gì đó đáng mang theo.</p>
        <Link href="/standards" className="text-link">Vì sao Game9K tuyển chọn? ↗</Link>
      </section>
    </main>
  );
}