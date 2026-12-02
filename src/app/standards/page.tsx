import Link from "next/link";
import { FolioExhibit } from "@/components/FolioExhibit";

const standards = [
  { id:"01", title:"Mục đích giáo dục", copy:"Mỗi game cần nói rõ người chơi sẽ học, hiểu, luyện tập hoặc phát triển điều gì. Giải trí vẫn quan trọng, nhưng không phải mục đích rỗng." },
  { id:"02", title:"Phù hợp độ tuổi", copy:"Đánh giá nội dung, ngôn ngữ, độ khó, hình ảnh, thời lượng, khả năng tiếp cận và thông tin phụ huynh cần biết." },
  { id:"03", title:"An toàn nội dung", copy:"Sàng lọc bạo lực, tình dục hoá, bắt nạt, thù ghét, cờ bạc, quấy rối, nội dung do người dùng tạo và liên kết ra ngoài." },
  { id:"04", title:"Nguồn tri thức", copy:"Kiến thức và trích dẫn cần có nguồn. Với Kinh Thánh hoặc khẳng định thần học, cần tham chiếu chính xác và có người đủ chuyên môn biên tập." },
  { id:"05", title:"Thiết kế lành mạnh", copy:"Không loot box, dark pattern, pay-to-win hoặc phần thưởng gây nghiện. Có giới hạn và quyền kiểm soát phù hợp với phụ huynh." },
  { id:"06", title:"Minh bạch thương mại", copy:"Công khai quảng cáo, tài trợ, mua hàng, subscription và dữ liệu thu thập. Không nhắm mục tiêu quảng cáo theo hành vi trẻ em." },
  { id:"07", title:"Review theo version", copy:"Quyết định duyệt gắn với build cụ thể. Cập nhật nội dung, gameplay hoặc mô hình thương mại có thể yêu cầu review lại." },
  { id:"08", title:"Studio có trách nhiệm", copy:"Xác minh quyền sở hữu trí tuệ, giấy phép tài sản, nguồn âm thanh/hình ảnh, quy trình xử lý báo cáo và đầu mối hỗ trợ." }
];

export default function StandardsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div className="page-hero-copy">
<p className="page-kicker">THE GAME9K STANDARD</p>
          <h1>Không phải game nào<br/>cũng lên kệ.<br/><em>Và đó là chủ đích.</em></h1>
          <p className="page-lead">Game9K vận hành như một nhà tuyển chọn: đưa đến người chơi những trải nghiệm có mục đích, phù hợp độ tuổi và được review theo một chuẩn minh bạch.</p>
          </div>
          <FolioExhibit plate="attention" label="GAME9K / EDITORIAL INSPECTION" description="Mô hình attention tương tác như một minh họa về việc tập trung và cân nhắc tín hiệu; không phải công cụ kiểm duyệt tự động." />
        </div>
      </section>
      <section className="content-section">
        <div className="container">
          <div className="section-heading section-heading-row">
            <div><p className="section-kicker">EDITORIAL SCREENING</p><h2>Chuẩn chung.<br/>Không bóp nghẹt sáng tạo.</h2></div>
            <p className="section-intro">Studio tự do sáng tạo cơ chế, thế giới và phong cách riêng. Game9K đánh giá phần mục đích, an toàn, sự trung thực và chất lượng build trước khi phát hành.</p>
          </div>
          <div className="standards-grid">
            {standards.map((item) => <article className="standard-item" key={item.id}><span>{item.id} / STANDARD</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}
            <article className="standard-item wide"><span>RELEASE GATE / VERSION CONTROL</span><h3>Duyệt một build, không đóng dấu vĩnh viễn.</h3><p>Mỗi quyết định phát hành ghi rõ game, version, ngày review, người review, nội dung đã kiểm tra, điểm cần khắc phục và bằng chứng. Bản cập nhật đáng kể sẽ trở lại quy trình sàng lọc.</p></article>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">SCRIPTURE & VALUES</p><h2>Một trục giá trị<br/>rõ ràng.</h2></div>
          <div className="content-copy">
            <p>Theo định hướng trong bản ghi âm, Kinh Thánh là trục nội dung nền tảng cho giai đoạn đầu, đặc biệt là những câu chuyện và dụ ngôn có thể chuyển hoá thành trải nghiệm học tập dễ nhớ. Từ trục đó, Game9K muốn phát triển các trò chơi khuyến khích nhân cách, văn hoá, lòng trắc ẩn và những điều tích cực.</p>
            <p>Game9K cần phân biệt rõ trích dẫn Kinh Thánh, diễn giải biên tập và nội dung hư cấu lấy cảm hứng. Không tự tạo câu trích dẫn, không gán lời cho nhân vật Kinh Thánh và không khẳng định mọi diễn giải đều được mọi truyền thống tôn giáo chấp nhận.</p>
            <div className="note-panel"><p>Đây là khung tiêu chí đề xuất dựa trên định hướng sáng lập, chưa phải chính sách được phê duyệt bởi hội đồng thần học, chuyên gia bảo vệ trẻ em hoặc cơ quan quản lý.</p></div>
          </div>
        </div>
      </section>
      <section className="content-section">
        <div className="container content-two-col">
          <div className="content-heading"><p className="section-kicker">THE RELEASE DECISION</p><h2>Từ đề xuất<br/>đến phê duyệt.</h2></div>
          <div className="content-copy">
            <div className="launch-steps">
              <div className="launch-step"><div><h3>Nhận hồ sơ và build</h3><p>Studio cung cấp thông tin, gameplay, nội dung, tài sản và mô hình thương mại.</p></div></div>
              <div className="launch-step"><div><h3>Đánh giá độc lập</h3><p>Reviewer ghi nhận mức độ phù hợp, vấn đề, bằng chứng và yêu cầu chỉnh sửa.</p></div></div>
              <div className="launch-step"><div><h3>Quyết định có lý do</h3><p>Approved, needs changes hoặc rejected; mọi trạng thái đều đi kèm lý do và version cụ thể.</p></div></div>
              <div className="launch-step"><div><h3>Giám sát sau phát hành</h3><p>Tiếp nhận báo cáo, xử lý sự cố và tái review khi build thay đổi hoặc có rủi ro mới.</p></div></div>
            </div>
          </div>
        </div>
      </section>
      <section className="closing-note container">
        <p className="section-kicker">STUDIOS & PARENTS</p>
        <h2>Niềm tin được<br/>xây bằng quy trình.</h2>
        <p>Một hệ sinh thái tốt cần cả studio sáng tạo, reviewer độc lập và phụ huynh có tiếng nói.</p>
        <Link className="button button-primary" href="/launchpad">Tìm hiểu Game9K Launchpad <span>↗</span></Link>
      </section>
    </main>
  );
}