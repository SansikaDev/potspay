import type { Metadata } from "next";
import Link from "next/link";

import { DemoQr } from "@/components/demo-qr";

export const metadata: Metadata = {
  title: "Guide",
  description: "Demo bakery, fast. Sample pounds. Your currency at setup.",
};

export default function GuidePage() {
  return (
    <main id="main">
      <header className="page-hero page-hero-bloom" data-bloom data-rise-hero>
        <div className="wrap bloom-content">
          <p className="kicker">Guide</p>
          <h1>Demo bakery, fast.</h1>
          <p className="lede">Sample pounds. Not a customer story. Your currency at setup.</p>
        </div>
      </header>

      <div className="wrap guide-layout">
        <nav className="guide-toc" aria-label="On this page">
          <a href="#open">Open</a>
          <a href="#paste">Paste</a>
          <a href="#profit">Profit</a>
          <a href="#pay">Pay</a>
          <a href="#more">More</a>
        </nav>
        <div>
          <div className="guide-qr" data-rise>
            <DemoQr tone="light" />
          </div>

          <article className="guide-step" data-rise id="open">
            <h2>1. Open</h2>
            <p>
              Choose <strong>Start with demo data</strong>. Reload or clear anytime in <strong>More → Settings</strong>.
            </p>
          </article>

          <article className="guide-step" data-rise id="paste">
            <h2>2. Paste</h2>
            <p>
              <strong>Add order</strong> → paste the chat → confirm prices. You send the reply yourself.
            </p>
            <blockquote className="sample">
              <strong>Paste this</strong>
              <p>
                Hi! It&apos;s Sarah. 2 dozen vanilla cupcakes and a chocolate birthday cake for Saturday - Happy 30th Mia
                in pink. About £85. Pickup 3pm. Thanks!
              </p>
            </blockquote>
          </article>

          <article className="guide-step" data-rise id="profit">
            <h2>3. Profit</h2>
            <p>Sale − materials − packaging − delivery − your hours. Demo: £85 in, £33 left.</p>
          </article>

          <article className="guide-step" data-rise id="pay">
            <h2>4. Pay</h2>
            <p>Record what you got. It splits into the four pots (start 40 / 20 / 30 / 10). Tips → Owner Pay by default.</p>
          </article>

          <article className="guide-step" data-rise id="more">
            <h2>5. Chase · export · home screen</h2>
            <p>
              Home flags who’s late. <strong>More → Statements</strong> for PDF/CSV. Add the web app to your home screen
              to keep the same data.
            </p>
            <p style={{ marginTop: 12 }}>
              <Link href="/">← Back to the pitch</Link>
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}
