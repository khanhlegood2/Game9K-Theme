import Link from "next/link";
import { notFound } from "next/navigation";
import { getGame, games } from "@/lib/catalog";
import { FolioExhibit } from "@/components/FolioExhibit";

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export default async function GameDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  return (
    <main>
      <section className="container game-detail-top">
        {game.slug === "parable-path" ? (
          <FolioExhibit
            plate="heart"
            compact
            className="folio-game-detail"
            label="PARABLE PATH / HUMAN DEVELOPMENT"
            description="Một plate giải phẫu tương tác của Folio Anatomy, dùng như hình minh họa khoa học về trái tim và sự sống; không phải nội dung hay trích dẫn Kinh Thánh."
          />
        ) : (
          <div className={"game-detail-art game-art art-" + game.art}>
            <span className="art-orbit art-orbit-one" />
            <span className="art-orbit art-orbit-two" />
            <span className="art-sigil" aria-hidden="true">✳</span>
            <span className="art-title">{game.title}</span>
            <span className="art-caption">GAME CONCEPT · 9K</span>
          </div>
        )}
        <div className="game-detail-copy">
          <div className="game-meta"><span>{game.category}</span><span>{game.age}</span><span>{game.format}</span></div>
          <h1>{game.title}</h1>
          <p className="game-subtitle">{game.subtitle}</p>
          <p className="game-desc">{game.description}</p>
          <div className="detail-tags">{game.values.map((value) => <span key={value}>{value}</span>)}</div>
          <div className="game-facts">
            <div><span>ĐỊNH DẠNG</span><strong>{game.format}</strong></div>
            <div><span>ĐỘ TUỔI</span><strong>{game.age}</strong></div>
            <div><span>TRẠNG THÁI</span><strong>Concept demo</strong></div>
          </div>
          <div className="concept-warning">Đây là concept minh hoạ để thảo luận sản phẩm, chưa phải game playable hoặc đã qua sàng lọc chính thức. Không có dữ liệu trẻ em hay tài khoản người chơi trong bản demo.</div>
          <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:24}}>
            <Link className="button button-dark" href="/standards">Xem tiêu chuẩn review <span>↗</span></Link>
            <Link className="text-link" href="/">Quay lại thư viện</Link>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">THE LEARNING IDEA</p><h2>Điều gì<br/>đọng lại?</h2></div>
          <div className="content-copy">
            <p>{game.learning}</p>
            <div className="note-panel"><p>{game.story}</p></div>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">PLAY DESIGN</p><h2>Cách cuộc<br/>chơi vận hành.</h2></div>
          <div className="content-copy">
            <div className="editorial-list">
              {game.mechanics.map((mechanic, index) => <div className="editorial-row" key={mechanic}><span>0{index+1}</span><div><h3>{mechanic}</h3><p>Thiết kế trải nghiệm đề xuất — sẽ được thử nghiệm và đánh giá trước khi phát hành.</p></div></div>)}
            </div>
          </div>
        </div>
      </section>
      <section className="container closing-note">
        <p className="section-kicker">A BETTER KIND OF PLAY</p>
        <h2>Game tốt bắt đầu<br/>từ mục đích tốt.</h2>
        <p>Một concept chỉ đi tiếp khi nội dung, trải nghiệm và phiên bản thực tế vượt qua quy trình sàng lọc Game9K.</p>
        <Link className="button button-primary" href="/launchpad">Tìm hiểu Launchpad <span>↗</span></Link>
      </section>
    </main>
  );
}