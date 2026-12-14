import { AppScreens } from "@/components/app-screens";
import { DemoLink } from "@/components/demo-link";
import { DemoQr } from "@/components/demo-qr";
import { PotsPayHero } from "@/components/potspay-hero";
import Link from "next/link";

export default function HomePage() {
  return (
    <main id="main">
      <div className="pp-hero">
        <PotsPayHero />
      </div>
      <p className="sr-only">
        Demo bakery, sample pounds. Sarah Collins orders a cake and 12 cupcakes for £85. Profit £33. Payment splits into
        Owner Pay, Tax, Restock and Growth.
      </p>

      <AppScreens />

      <section className="section" id="problem">
        <div className="wrap">
          <div className="section-head" data-rise>
            <span className="idx">01</span>
            <h2>The chat has the order. Not the profit.</h2>
          </div>
          <div className="cards" data-stagger>
            <article className="card">
              <h3>Guessed price</h3>
              <p>Materials, time, delivery — never in one sum.</p>
            </article>
            <article className="card">
              <h3>Quiet deposit</h3>
              <p>Half paid. Balance lost in the thread.</p>
            </article>
            <article className="card">
              <h3>One pocket</h3>
              <p>Wages, tax and restock all mixed.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="product">
        <div className="wrap" id="how">
          <div className="section-head" data-rise>
            <span className="idx">02</span>
            <h2>Three moves.</h2>
          </div>
          <div className="steps" data-stagger>
            <article className="step">
              <span className="step-num">1</span>
              <div>
                <h3>Paste</h3>
                <p>WhatsApp, IG, SMS. Order drafts on the phone.</p>
              </div>
            </article>
            <article className="step">
              <span className="step-num">2</span>
              <div>
                <h3>Profit</h3>
                <p>Sale minus costs and your hours. Demo: £85 → £33.</p>
              </div>
            </article>
            <article className="step">
              <span className="step-num">3</span>
              <div>
                <h3>Pots</h3>
                <p>Payment splits 40 / 20 / 30 / 10. You can change it.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-bloom" id="pots" data-bloom>
        <div className="wrap bloom-content">
          <div className="section-head" data-rise>
            <span className="idx">03</span>
            <h2>Four pots. One payment.</h2>
            <p>Labels for money you already have. Not a bank move.</p>
          </div>
          <div className="pots" data-stagger>
            <article className="pot pot-owner">
              <div className="jar" aria-hidden="true">
                <div className="jar-fill" style={{ ["--full" as string]: 40 }} />
              </div>
              <h3>Owner Pay</h3>
              <p className="pct">40%</p>
              <p>Pay yourself.</p>
            </article>
            <article className="pot pot-tax">
              <div className="jar" aria-hidden="true">
                <div className="jar-fill" style={{ ["--full" as string]: 20 }} />
              </div>
              <h3>Tax</h3>
              <p className="pct">20%</p>
              <p>Set aside.</p>
            </article>
            <article className="pot pot-restock">
              <div className="jar" aria-hidden="true">
                <div className="jar-fill" style={{ ["--full" as string]: 30 }} />
              </div>
              <h3>Restock</h3>
              <p className="pct">30%</p>
              <p>Next order.</p>
            </article>
            <article className="pot pot-growth">
              <div className="jar" aria-hidden="true">
                <div className="jar-fill" style={{ ["--full" as string]: 10 }} />
              </div>
              <h3>Growth</h3>
              <p className="pct">10%</p>
              <p>Tools &amp; reach.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-bloom" id="try" data-bloom data-bloom-seed="174074800">
        <div className="wrap bloom-content try-grid">
          <div className="section-head" data-rise>
            <span className="idx">04</span>
            <h2>Try it on your phone.</h2>
            <p>Demo bakery. Sample pounds. No sign-up.</p>
          </div>
          <DemoQr tone="dark" />
        </div>
      </section>

      <section className="section" id="who">
        <div className="wrap">
          <div className="section-head" data-rise>
            <span className="idx">05</span>
            <h2>Built for bakers. Works for makers.</h2>
          </div>
          <div className="who who-tight" data-stagger>
            <article>
              <h3>Bakers</h3>
              <p>Cakes, trays, catering.</p>
            </article>
            <article>
              <h3>Makers</h3>
              <p>Candles, jewellery, sessions.</p>
            </article>
            <article>
              <h3>Resellers</h3>
              <p>Buy in. Sell on. Restock pot.</p>
            </article>
          </div>
          <ul className="check-list pitch-facts" data-rise>
            <li>On the device. Works offline. No account.</li>
            <li>You record money already received — PotsPay doesn’t charge cards.</li>
            <li>Tax pot is a % you choose. Not tax advice.</li>
          </ul>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap">
          <div className="section-head" data-rise>
            <span className="idx">06</span>
            <h2>Quick answers</h2>
          </div>
          <div className="faq">
            <details>
              <summary>Does it take payments?</summary>
              <p>No. You log money you already got.</p>
            </details>
            <details>
              <summary>Where’s the data?</summary>
              <p>On that phone or browser. Offline. No sign-up.</p>
            </details>
            <details>
              <summary>Not a baker?</summary>
              <p>Same app. Demo is a bakery so it’s concrete.</p>
            </details>
            <details>
              <summary>How do I try?</summary>
              <p>Scan the QR, or tap Try the demo → Start with demo data.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band bloom-field" data-bloom data-bloom-seed="174074701">
            <div className="bloom-content cta-with-qr">
              <div>
                <h2>Open the demo.</h2>
                <p>Paid order. Deposit. Late balance. Then your prices.</p>
                <div className="actions">
                  <DemoLink className="btn btn-on-dark">Try the demo</DemoLink>
                  <Link className="btn btn-ghost" href="/guide">
                    Short guide
                  </Link>
                </div>
              </div>
              <DemoQr tone="dark" compact />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
