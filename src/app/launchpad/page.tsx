import Link from "next/link";
import { FolioExhibit } from "@/components/FolioExhibit";

const rounds = [
  { version: "Phiên bản 0.1", phase: "Bản thử nghiệm", goal: "Chứng minh gameplay cốt lõi và giá trị giáo dục.", evidence: "Prototype có thể chơi, learning goals, test plan và báo cáo kiểm thử.", status: "Vòng mẫu · Chưa mở" },
  { version: "Phiên bản 0.2", phase: "Beta", goal: "Kiểm chứng trải nghiệm với nhóm người dùng phù hợp.", evidence: "Bản beta, kết quả usability, review an toàn và kế hoạch sửa lỗi.", status: "Vòng mẫu · Chưa mở" },
  { version: "Phiên bản 1.0", phase: "Bản ứng viên phát hành", goal: "Hoàn thiện build đủ điều kiện phát hành.", evidence: "Build candidate, hồ sơ nội dung, quyền sở hữu và phê duyệt phát hành.", status: "Vòng mẫu · Chưa mở" }
];

export default function LaunchpadPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div className="page-hero-copy">
<p className="page-kicker">GAME9K · LAUNCHPAD</p>
          <h1>Nuôi dưỡng ý tưởng.<br/><em>Phát hành có trách nhiệm.</em></h1>
          <p className="page-lead">Game9K Launchpad kết nối studio, đội ngũ sáng tạo và nguồn lực phát triển. Mỗi vòng gọi vốn — nếu được triển khai — gắn với một game version, một phạm vi công việc và những cột mốc được kiểm chứng.</p>
          </div>
          <FolioExhibit plate="grid" label="GAME9K / MẠNG LƯỚI STUDIO" description="Mô hình lưới năng lượng tương tác gợi hình cho hệ sinh thái studio, nguồn lực và các chặng phát triển game version." />
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">CÁC VÒNG THEO PHIÊN BẢN</p><h2>Một phiên bản.<br/>Một cam kết.</h2></div>
          <div className="content-copy">
            <p>Game không gọi vốn bằng một lời hứa chung chung. Studio đề xuất phiên bản tiếp theo, nói rõ phiên bản đó sẽ tạo ra điều gì, cần nguồn lực nào, rủi ro ra sao và Game9K sẽ đánh giá kết quả bằng bằng chứng gì.</p>
            <div className="version-list">
              {rounds.map((round) => <article className="version-row" key={round.version}>
                <div><div className="version-name">{round.version}</div><span className="version-tag">{round.phase}</span></div>
                <div><p><strong>{round.goal}</strong></p><p style={{marginTop:7}}>{round.evidence}</p></div>
                <span className="version-status">{round.status}</span>
              </article>)}
            </div>
            <p style={{fontSize:".78rem",marginTop:16}}>Các vòng phía trên mô tả lifecycle mẫu; hiện không có campaign hay khoản gọi vốn công khai nào đang hoạt động.</p>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">Cách thức hoạt động</p><h2>Từ ý tưởng<br/>đến thư viện.</h2></div>
          <div className="content-copy">
            <div className="launch-steps">
              <div className="launch-step"><div><h3>Studio gửi đề xuất</h3><p>Giới thiệu đội ngũ, concept, đối tượng, mục tiêu học tập, quyền sở hữu và version đang hướng tới.</p></div></div>
              <div className="launch-step"><div><h3>Game9K thẩm định</h3><p>Review mission fit, tuổi phù hợp, nội dung, gameplay, an toàn, ngân sách và năng lực thực thi.</p></div></div>
              <div className="launch-step"><div><h3>Công bố round theo version</h3><p>Chỉ công bố sau khi có hồ sơ phạm vi, ngân sách, loại hình tài trợ, rủi ro, quyền lợi và điều khoản rõ ràng.</p></div></div>
              <div className="launch-step"><div><h3>Giải ngân theo milestone</h3><p>Đối chiếu deliverable và bằng chứng; cập nhật tiến độ tới người đồng hành.</p></div></div>
              <div className="launch-step"><div><h3>Review build và phát hành</h3><p>Build hoàn thành phải qua review mới được đưa lên catalogue. Version tiếp theo có hồ sơ và quyết định riêng.</p></div></div>
            </div>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">MINH BẠCH GỌI VỐN</p><h2>Minh bạch<br/>trước khi<br/>kêu gọi.</h2></div>
          <div className="content-copy">
            <p>Grant, sponsorship, reward-based backing, revenue share, debt và equity là các cấu trúc khác nhau. Không được trình bày lẫn lộn, không được hứa lợi nhuận và không được nhận tiền công chúng trước khi cấu trúc pháp lý, thanh toán, thuế, KYC/AML, bảo vệ người tiêu dùng và quy định gọi vốn tại các thị trường liên quan được thẩm định.</p>
            <div className="note-panel"><p>Launchpad trong repository hiện là prototype mô tả sản phẩm, không phải chào bán chứng khoán, lời mời đầu tư hay nền tảng nhận tiền. Cần luật sư và chuyên gia tài chính rà soát trước khi vận hành tại Việt Nam hoặc thị trường khác.</p></div>
            <Link href="/standards" className="text-link" style={{marginTop:22}}>Đọc chuẩn nội dung và phát hành ↗</Link>
          </div>
        </div>
      </section>
      <section className="closing-note container">
        <p className="section-kicker">Dành cho studio game</p>
        <h2>Giữ bản sắc sáng tạo.<br/>Chia sẻ chuẩn mực.</h2>
        <p>Game9K không áp một công thức gameplay cho mọi studio. Game9K đặt ra chuẩn về mục đích, an toàn, minh bạch và chất lượng phát hành.</p>
        <Link href="/standards" className="button button-dark">Xem bộ tiêu chí <span>↗</span></Link>
      </section>
    </main>
  );
}