import type { Metadata } from "next";
import Link from "next/link";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { RetainedHome } from "@/components/RetainedHome";
import { RetainedGameDetails } from "@/components/RetainedGameDetails";
import { MobileNavigation } from "@/components/MobileNavigation";
import "./furrow.tokens.css";
import "./furrow.base.css";
import "./globals.css";
import "../components/test-rig/kit/iso.css";
import "../components/test-rig/examples/test-rig/stretch.css";
import "./furrow.css";
import "./mobile.css";

export const metadata: Metadata = {
  title: "Game9K — Chơi để trưởng thành",
  description: "Cổng game giáo dục được tuyển chọn theo sứ mệnh, chuẩn an toàn và giá trị phát triển con người.",
  metadataBase: new URL("https://game9k.com"),
  openGraph: {
    title: "Game9K — Chơi để trưởng thành",
    description: "Know. Create. Discover. Commit. Act. Improve. Care. Connect. Build.",
    type: "website"
  }
};

const nav = [
  { href: "/", label: "Khám phá" },
  { href: "/atlas", label: "Play Atlas" },
  { href: "/standards", label: "Chuẩn Game9K" },
  { href: "/loyalty", label: "Hành trình 9K" },
  { href: "/launchpad", label: "Launchpad" }
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <LanguageProvider>
        <header className="site-header">
          <div className="container nav-inner">
            <Link className="brand" href="/" aria-label="Game9K trang chủ">
              <span className="brand-mark">G<span>9</span>K</span>
              <span className="brand-word">Game9K<span className="brand-dot">.</span></span>
            </Link>
            <nav className="main-nav" aria-label="Điều hướng chính">
              {nav.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
            </nav>
            <div className="nav-actions">
              <LanguageToggle />
              <Link className="button button-dark button-small" href="/launchpad">Đăng nhập <span aria-hidden="true">↗</span></Link>
            </div>
            <MobileNavigation items={nav} />
          </div>
        </header>
        <RetainedHome><RetainedGameDetails>{children}</RetainedGameDetails></RetainedHome>
        <footer className="site-footer">
          <div className="container footer-main">
            <div>
              <Link className="brand brand-footer" href="/">
                <span className="brand-mark">G<span>9</span>K</span>
                <span className="brand-word">Game9K<span className="brand-dot">.</span></span>
              </Link>
              <p className="footer-manifesto">Chơi để trưởng thành.<br/>Khám phá điều tốt đẹp, cùng nhau kiến tạo.</p>
            </div>
            <div className="footer-links">
              <div><strong>Khám phá</strong><Link href="/">Thư viện game</Link><Link href="/#book">Sổ game</Link><Link href="/atlas">Play Atlas</Link><Link href="/#culture">Triết lý văn hóa 9K</Link></div>
              <div><strong>Hành trình</strong><Link href="/#day">Một ngày tại Game9K</Link><Link href="/loyalty">Hành trình 9K</Link><Link href="/#inspection">Hồ sơ review</Link></div>
              <div><strong>Dành cho studio</strong><Link href="/launchpad">Quy trình phát hành</Link><Link href="/standards">Tiêu chí nội dung</Link></div>
            </div>
          </div>
          <div className="container footer-bottom">
            <span>© Game9K. Chơi có mục đích.</span>
            <span>Bản thử nghiệm sản phẩm · Nội dung game minh hoạ</span>
          </div>
        </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}