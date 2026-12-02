"use client";

import { useEffect, useRef } from "react";

export function GameInspection() {
  const reportRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const report = reportRef.current;
    if (!report) return;

    const bounds = report.getBoundingClientRect();
    if (bounds.top <= window.innerHeight) return;

    report.classList.add("is-folded");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          report.classList.remove("is-folded");
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(report);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="inspect game-inspection" id="inspection" aria-labelledby="inspection-head">
      <div className="container inspect__grid game-inspection__grid">
        <div className="inspect__text game-inspection__text">
          <p className="section-kicker">GAME9K / VERSION REVIEW</p>
          <h2 id="inspection-head">Ready for a closer look</h2>
          <p className="lead">Mỗi game version cần một hồ sơ đủ rõ để người chơi, phụ huynh, studio và nhóm biên tập hiểu điều gì đã được kiểm tra — và điều gì chưa.</p>
          <dl className="logs game-review-logs">
            <div>
              <dt><i className="mark game-review-mark game-review-mark--purpose" aria-hidden="true"/>Mục đích & nội dung</dt>
              <dd>Mục tiêu học tập, nội dung, nguồn tham chiếu, quyền sử dụng tài sản.</dd>
            </div>
            <div>
              <dt><i className="mark game-review-mark game-review-mark--safety" aria-hidden="true"/>Độ tuổi & an toàn</dt>
              <dd>Độ tuổi đề xuất, bạo lực, ngôn ngữ, chat, quảng cáo, mua hàng và dữ liệu.</dd>
            </div>
            <div>
              <dt><i className="mark game-review-mark game-review-mark--build" aria-hidden="true"/>Build & phát hành</dt>
              <dd>Game version, changelog, bằng chứng kiểm thử, quyết định review và điều kiện phát hành.</dd>
            </div>
          </dl>
          <p className="game-inspection__principle">Review theo phiên bản — không đóng dấu vĩnh viễn cho tên game.</p>
        </div>

        <div className="grid-page game-review-stage">
          <article className="entry entry--still inspect__entry game-review-card" aria-label="Hồ sơ concept minh hoạ Parable Path">
            <div className="entry__page">
              <header className="entry__head">
                <span className="entry__kind"><i className="mark game-review-mark--purpose" aria-hidden="true"/>Game concept</span>
                <span className="entry__date num">G9K / 001</span>
                <span className="entry__time">Parable Path</span>
              </header>
              <dl className="entry__cells game-review-cells">
                <div><dt>Vùng nội dung</dt><dd>Kinh Thánh</dd></div>
                <div><dt>Trải nghiệm</dt><dd>Phiêu lưu · Giải đố</dd></div>
                <div><dt>Độ tuổi</dt><dd>7+ · Đề xuất</dd></div>
                <div><dt>Build</dt><dd>Chưa đính kèm</dd></div>
                <div><dt>Học hỏi</dt><dd>Lòng trắc ẩn</dd></div>
                <div><dt>Quyết định</dt><dd>Chưa review</dd></div>
              </dl>
              <p className="entry__state"><i className="chip chip--held">Concept only · No release approval</i></p>
            </div>
            <div className="entry__foot entry__foot--save">
              <span className="entry__save game-review-save">Version review card · Sample</span>
            </div>
          </article>

          <figure className="doc game-review-document" ref={reportRef} aria-label="Bản hồ sơ review Game9K minh hoạ, trạng thái bản nháp">
            <div className="doc__sheet">
              <span className="doc__crease" style={{top:"33.33%"}} aria-hidden="true"/>
              <span className="doc__crease" style={{top:"66.67%"}} aria-hidden="true"/>
              <div className="doc__top">
                <p className="doc__title">Game9K review record</p>
                <p className="doc__farm">Parable Path · Concept draft</p>
              </div>
              <p className="doc__sub">01 / Mission & learning</p>
              <table className="doc__tbl">
                <tbody>
                  <tr><td>Purpose</td><td>Stories & reflection</td></tr>
                  <tr><td>Learning goals</td><td>Empathy · choices</td></tr>
                  <tr><td>Sources / rights</td><td>To be verified</td></tr>
                </tbody>
              </table>
              <p className="doc__sub">02 / Age & safety</p>
              <table className="doc__tbl">
                <tbody>
                  <tr><td>Age guidance</td><td>7+ · Proposed</td></tr>
                  <tr><td>Safety review</td><td>Not assessed</td></tr>
                  <tr><td>Privacy / commerce</td><td>Not assessed</td></tr>
                </tbody>
              </table>
              <p className="doc__sub">03 / Build & release</p>
              <table className="doc__tbl">
                <tbody>
                  <tr><td>Version / build</td><td>Concept · No build</td></tr>
                  <tr><td>Test evidence</td><td>Not attached</td></tr>
                  <tr><td>Release decision</td><td>No approval</td></tr>
                </tbody>
              </table>
              <p className="doc__foot"><i className="chip chip--held">Draft · Not reviewed</i><span className="num">G9K / TEMPLATE</span></p>
            </div>
            <figcaption className="visually-hidden">Mẫu hồ sơ review, chưa phải kết quả kiểm duyệt một game thật.</figcaption>
          </figure>
        </div>
      </div>
      <div className="container">
        <p className="game-inspection__disclaimer">Hồ sơ bên phải chỉ là mẫu giao diện trên concept Parable Path. Các mục chưa được đánh giá đều ghi rõ “Not assessed”, “To be verified” hoặc “No approval”.</p>
      </div>
    </section>
  );
}
