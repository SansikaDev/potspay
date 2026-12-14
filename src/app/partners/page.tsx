import type { Metadata } from "next";

import { ContactPanel } from "@/components/contact-panel";
import { DemoQr } from "@/components/demo-qr";

export const metadata: Metadata = {
  title: "Partners",
  description: "Put the PotsPay demo in front of your clubs, markets, suppliers and teachers.",
};

export default function PartnersPage() {
  return (
    <main id="main">
      <header className="page-hero page-hero-bloom" data-bloom>
        <div className="wrap bloom-content">
          <p className="kicker">Partners</p>
          <h1>Put the demo in front of your people.</h1>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 28 }}>
        <div className="wrap">
          <div className="letter" data-stagger>
            <p>For clubs, markets, suppliers and teachers. No fee. No form. Share the demo bakery.</p>
            <p>On-device. Offline. No accounts. Records money already received — doesn’t move funds.</p>
          </div>

          <div className="partners-qr" data-rise>
            <DemoQr tone="light" compact />
          </div>

          <div className="who who-tight" data-stagger>
            <article>
              <h3>Clubs</h3>
              <p>Show one paid, one deposit, one late.</p>
            </article>
            <article>
              <h3>Suppliers</h3>
              <p>Talk real profit, not logo walls.</p>
            </article>
            <article>
              <h3>Teachers</h3>
              <p>Resettable demo + pricing helper.</p>
            </article>
          </div>

          <ContactPanel />
        </div>
      </section>
    </main>
  );
}
