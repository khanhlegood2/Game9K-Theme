import Link from "next/link";
import { GameAtlas } from "@/components/GameAtlas";
import { FolioExhibit } from "@/components/FolioExhibit";

export const metadata = {
  title: "Game9K Play Atlas — Bản đồ thế giới game",
  description: "Khám phá bản đồ các vùng nội dung game, cổng review và đường đi từ studio đến thư viện Game9K."
};

export default function AtlasPage() {
  return (
    <main>
      <section className="page-hero atlas-page-hero">
        <div className="container page-hero-grid">
          <div className="page-hero-copy">
            <p className="page-kicker">GAME9K / TỜ BẢN ĐỒ 001</p>
            <h1>Bản đồ thế giới<br/><em>trò chơi tốt đẹp hơn.</em></h1>
            <p className="page-lead">Một bản đồ biên tập của Game9K: từ những câu chuyện khơi mở lòng trắc ẩn đến khoa học, tư duy, sáng tạo và hợp tác. Studio có thể tự do tạo nên thế giới riêng — nhưng mọi phiên bản đều đi qua cổng review trước khi được xuất bản.</p>
            <div className="page-hero-actions">
              <Link className="button button-dark" href="/">Khám phá thư viện <span>↗</span></Link>
              <Link className="text-link" href="/standards">Cách Game9K tuyển chọn</Link>
            </div>
          </div>
          <FolioExhibit plate="hashmap" label="GAME9K / MỤC LỤC TRÒ CHƠI" description="Một mô hình sắp xếp và tra cứu tương tác — gợi hình cho thư viện game được tuyển chọn." />
        </div>
      </section>
      <GameAtlas standalone />
      <section className="container closing-note">
        <p className="section-kicker">NGUYÊN TẮC GAME9K</p>
        <h2>Không giới hạn<br/>sự sáng tạo.<br/>Giữ vững mục đích.</h2>
        <p>Game9K không yêu cầu mọi game phải trông giống nhau. Chúng cùng chia sẻ chuẩn về giá trị, nội dung, độ tuổi phù hợp và sự an toàn.</p>
        <Link href="/launchpad" className="button button-primary">Đưa game vào Launchpad <span>↗</span></Link>
      </section>
    </main>
  );
}