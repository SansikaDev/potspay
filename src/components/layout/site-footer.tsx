import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Link className="brand footer-brand" href="/">
            <BrandMark size={32} />
            <span>PotsPay</span>
          </Link>
          <p className="fine" style={{ marginTop: 12 }}>
            Pots are labels for money you already have. This site does not take payments.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/#product">The pitch</Link>
          <Link href="/guide">Guide</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/#faq">Questions</Link>
        </nav>
      </div>
    </footer>
  );
}
