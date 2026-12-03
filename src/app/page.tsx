// The persistent homepage lives in the root layout so its interactive frames
// are not torn down when a visitor uses client-side navigation. This tiny
// route-level element lets Next.js find the top of the page for scroll/focus.
export default function HomePage() {
  return <div aria-hidden="true" data-home-scroll-anchor style={{ height: 1, marginBottom: -1 }} />;
}
