import Link from "next/link";

export function CreatorCredit() {
  return (
    <p className="creator-credit">
      <span>MIT</span>
      <span>Built by</span>
      <Link href="https://khanhxl.vercel.app/" target="_blank" rel="noreferrer">Lê Xuân Khánh</Link><span>.</span>
    </p>
  );
}
