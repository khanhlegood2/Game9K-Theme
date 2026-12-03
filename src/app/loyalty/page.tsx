import Link from "next/link";
import { FolioExhibit } from "@/components/FolioExhibit";

const stages = [
  { label: "TƯ DUY", title: "Hiểu biết · Sáng tạo · Khám phá", copy: "Học một điều mới, thử sáng tạo và khám phá một góc nhìn khác." },
  { label: "HÀNH ĐỘNG", title: "Cam kết · Hành động · Cải tiến", copy: "Chọn một mục tiêu nhỏ, thực hành và nhìn lại điều đã tiến bộ." },
  { label: "TÁC ĐỘNG", title: "Quan tâm · Kết nối · Kiến tạo", copy: "Chia sẻ điều tốt, cộng tác và tạo ra tác động có ích." }
];

export default function LoyaltyPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div className="page-hero-copy">
<p className="page-kicker">Hành trình người chơi</p>
          <h1>Tiến bộ là<br/><em>phần thưởng.</em></h1>
          <p className="page-lead">Một hệ thống loyalty lấy cảm hứng từ động lực học tập của Duolingo — nhưng đặt chất lượng trải nghiệm, sự cân bằng và giá trị người chơi tạo ra lên trước thời gian online.</p>
          </div>
          <FolioExhibit plate="heart" label="GAME9K / NHỊP CHƠI LÀNH MẠNH" description="Mô hình trái tim vận hành như một ẩn dụ về nhịp điệu cân bằng và sự quan tâm đến con người; không phải dữ liệu sức khỏe người chơi." />
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">VÒNG LẶP 9K</p><h2>Mỗi bước nhỏ<br/>đều có ý nghĩa.</h2></div>
          <div className="content-copy">
            <div className="loyalty-map">
              {stages.map((stage, index) => <article className="loyalty-card" key={stage.label}><span>0{index+1} / {stage.label}</span><strong>{stage.title}</strong><p>{stage.copy}</p></article>)}
            </div>
            <p style={{marginTop:22}}>Điểm thưởng được gắn với hoạt động học tập có ý nghĩa, phản tư, sáng tạo và hợp tác — không phải cứ chơi lâu hơn thì nhận nhiều hơn.</p>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">Vòng lặp phần thưởng lành mạnh</p><h2>Động lực,<br/>không áp lực.</h2></div>
          <div className="content-copy">
            <div className="editorial-list">
              <div className="editorial-row"><span>01</span><div><h3>Ghi nhận tiến bộ thực chất</h3><p>Hoàn thành mục tiêu học, giải thích cách suy nghĩ, sáng tạo một sản phẩm hoặc hỗ trợ bạn chơi.</p></div></div>
              <div className="editorial-row"><span>02</span><div><h3>Streak có ngày nghỉ</h3><p>Chuỗi ngày học khích lệ thói quen, không phạt trẻ khi nghỉ. Có ngày phục hồi và không dùng thông báo gây cảm giác tội lỗi.</p></div></div>
              <div className="editorial-row"><span>03</span><div><h3>Quà tặng có ý nghĩa</h3><p>Vật phẩm học tập, quyền mở nội dung sáng tạo hoặc phần thưởng do phụ huynh phê duyệt.</p></div></div>
              <div className="editorial-row"><span>04</span><div><h3>Phụ huynh đồng hành</h3><p>Giới hạn thời gian theo độ tuổi, minh bạch tiến độ và quản lý mọi giao dịch hay đổi quà.</p></div></div>
            </div>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">Điều chúng tôi không tối ưu</p><h2>Không đánh đổi<br/>trẻ em để tăng<br/>tương tác.</h2></div>
          <div className="content-copy">
            <p>Game9K không thiết kế loyalty để tối đa hoá số giờ chơi, lượt xem quảng cáo hay hành vi mua lặp lại. Không loot box, pay-to-win, quảng cáo nhắm mục tiêu theo hành vi trẻ em hoặc mua hàng không có chấp thuận phù hợp.</p>
            <div className="note-panel"><p>Đây là nguyên tắc sản phẩm đề xuất. Chính sách bảo vệ trẻ em, quyền riêng tư, thanh toán và quảng cáo cần được rà soát pháp lý trước khi triển khai thật.</p></div>
          </div>
        </div>
      </section>
      <section className="closing-note container">
        <p className="section-kicker">Trưởng thành vượt ra ngoài trò chơi</p>
        <h2>Chơi một chút.<br/>Lớn lên một chút.</h2>
        <p>Hành trình 9K kết nối trò chơi với những thói quen tốt ngoài đời thực.</p>
        <Link href="/standards" className="text-link">Xem chuẩn Game9K ↗</Link>
      </section>
    </main>
  );
}