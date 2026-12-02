import type { CSSProperties } from "react";

type TimelineEvent = {
  time: string;
  position: number;
  title: string;
  detail: string;
  kind: "player" | "studio" | "review";
  alignEnd?: boolean;
};

const tracks: { name: string; kind: TimelineEvent["kind"]; events: TimelineEvent[] }[] = [
  {
    name: "Người chơi",
    kind: "player",
    events: [
      { time: "08:30", position: 0.5, title: "Chọn mục tiêu hôm nay", detail: "Một mục tiêu học tập nhỏ", kind: "player" },
      { time: "10:15", position: 2.25, title: "Bắt đầu một màn chơi", detail: "Một game phù hợp độ tuổi", kind: "player" },
      { time: "12:30", position: 4.5, title: "Phản tư & ghi nhận", detail: "Điều gì mình vừa khám phá?", kind: "player" }
    ]
  },
  {
    name: "Studio",
    kind: "studio",
    events: [
      { time: "10:00", position: 2, title: "Gửi game version", detail: "Concept / build và changelog", kind: "studio" },
      { time: "14:30", position: 6.5, title: "Bổ sung bằng chứng", detail: "Milestone và tài liệu đi kèm", kind: "studio", alignEnd: true }
    ]
  },
  {
    name: "Editorial & review",
    kind: "review",
    events: [
      { time: "11:00", position: 3, title: "Sàng lọc nội dung", detail: "Mục đích, độ tuổi, an toàn", kind: "review" },
      { time: "16:00", position: 8, title: "Phản hồi theo version", detail: "Yêu cầu chỉnh sửa hoặc bước tiếp theo", kind: "review", alignEnd: true }
    ]
  }
];

const hours = [
  { position: 0, label: "08:00" },
  { position: 2, label: "10:00" },
  { position: 4, label: "12:00" },
  { position: 6, label: "14:00" },
  { position: 8, label: "16:00" },
  { position: 10, label: "18:00" }
];

export function GameDay() {
  return (
    <section className="day game-day" id="day" aria-labelledby="day-head">
      <div className="container">
        <div className="day__head game-day__head">
          <div>
            <p className="section-kicker">GAME9K / DAILY RHYTHM</p>
            <h2 id="day-head">One day, across the game world</h2>
          </div>
          <p className="day__date">Một ngày minh hoạ<br/><span>Người chơi · Studio · Hội đồng review</span></p>
        </div>

        <div className="sched game-schedule" role="table" aria-label="Dòng thời gian minh hoạ của người chơi, studio và nhóm review">
          <div className="sched__scale game-schedule__scale" role="row" aria-hidden="true">
            <span className="sched__name"/>
            <span className="sched__hours">
              {hours.map((hour) => <span className="num" key={hour.label} style={{"--t":hour.position} as CSSProperties}>{hour.label}</span>)}
            </span>
          </div>
          {tracks.map((track) => (
            <div className={"sched__row game-schedule__row game-schedule__row--"+track.kind} role="row" key={track.kind}>
              <span className="sched__name game-schedule__name" role="rowheader">
                <i className={"game-track-mark game-track-mark--"+track.kind} aria-hidden="true"/>
                {track.name}
              </span>
              <span className="sched__track game-schedule__track" role="cell">
                {track.events.map((event) => (
                  <span
                    className={"ev game-event"+(event.alignEnd ? " ev--end" : "")}
                    key={event.time}
                    style={{"--t":event.position} as CSSProperties}
                  >
                    <time className="num">{event.time}</time>
                    <b>{event.title}</b>
                    <small>{event.detail}</small>
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>

        <div className="game-day__legend">
          <span><i className="game-track-mark game-track-mark--player"/> Hành trình người chơi</span>
          <span><i className="game-track-mark game-track-mark--studio"/> Công việc studio</span>
          <span><i className="game-track-mark game-track-mark--review"/> Sàng lọc & review</span>
        </div>
        <p className="game-day__note">Đây là nhịp vận hành minh hoạ để giải thích cách các bên kết nối trong Game9K, không phải lịch hoạt động thực tế, dữ liệu người dùng hay cam kết thời gian xử lý.</p>
      </div>
    </section>
  );
}
