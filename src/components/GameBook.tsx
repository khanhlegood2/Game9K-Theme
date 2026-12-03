"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { games, categories } from "@/lib/catalog";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function GameBook() {
  const { language } = useLanguage();
  const [active, setActive] = useState<string>("Tất cả");
  const visible = useMemo(
    () => active === "Tất cả" ? games : games.filter((game) => game.category === active),
    [active]
  );

  return (
    <section className="book game-book" id="book" aria-labelledby="book-head">
      <div className="container">
        <div className="sheet index game-index">
          <div className="index__top game-index__top">
            <div className="index__title">
              <p className="section-kicker">Sổ đăng ký danh mục</p>
              <h2 id="book-head">Sổ trò chơi</h2>
              <p className="index__farm">Sổ đăng ký các concept game · <span className="num">{games.length.toString().padStart(2,"0")}</span> hồ sơ minh hoạ</p>
            </div>
            <div className="seg game-book__filters" role="group" aria-label="Lọc game theo vùng nội dung">
              {categories.map((category) => (
                <button
                  className="seg__tab"
                  type="button"
                  key={category}
                  aria-pressed={active === category}
                  onClick={() => setActive(category)}
                >
                  {category === "Tất cả" ? "Tất cả game" : category}
                </button>
              ))}
            </div>
          </div>

          <div className="game-book__table-wrap">
            <table className="tbl game-register">
              <caption className="visually-hidden">Danh mục concept game Game9K, có thể lọc theo vùng nội dung.</caption>
              <thead>
                <tr>
                  <th scope="col">Trò chơi / ý tưởng</th>
                  <th scope="col">Vùng nội dung</th>
                  <th scope="col">Trải nghiệm</th>
                  <th scope="col">Định hướng học hỏi</th>
                  <th scope="col">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((game, index) => (
                  <tr key={game.slug} className={index === 0 && active === "Tất cả" ? "is-lead" : ""}>
                    <th scope="row" className="game-register__game">
                      <span className="num game-register__number">{String(games.findIndex((item) => item.slug === game.slug)+1).padStart(2,"0")}</span>
                      <span className="game-register__name">
                        <Link href={"/games/" + game.slug} className="game-register__title">{game.title}</Link>
                        <span className="game-register__subtitle">{game.subtitle}</span>
                      </span>
                    </th>
                    <td><span className="game-register__category">{game.category}</span></td>
                    <td className="game-register__format">{game.format}</td>
                    <td className="game-register__learning">{game.learning}</td>
                    <td className="game-register__stage">
                      <span className="chip chip--held">Ý tưởng minh họa</span>
                      <span className="game-register__age">{game.age}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="game-book__foot">
            <span className="num" data-i18n-ignore aria-live="polite">
              {String(visible.length).padStart(2,"0")} / {String(games.length).padStart(2,"0")} {language === "vi" ? "hồ sơ đang hiển thị" : "dossiers displayed"}
            </span>
            <span>Chọn một hồ sơ để xem concept và định hướng thiết kế ↗</span>
          </div>
        </div>
        <p className="game-book__disclaimer">Sổ đăng ký hiện chứa concept minh hoạ trong prototype. Không có game nào trong danh sách này được xác nhận là đã phát hành hoặc đã vượt qua quy trình review.</p>
      </div>
    </section>
  );
}
