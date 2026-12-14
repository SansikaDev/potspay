"use client";

import Link from "next/link";

import { siteContact } from "@/site-config";

export function ContactPanel() {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteContact.email) ? siteContact.email : "";
  const whatsapp =
    siteContact.whatsapp.length >= 8 && siteContact.whatsapp.length <= 15 ? siteContact.whatsapp : "";
  const hasContact = Boolean(email || whatsapp);

  return (
    <div className="contact-panel" data-rise id="contact">
      <h2>Write to us</h2>
      {!hasContact && <p>Email and WhatsApp land here before launch.</p>}
      <div className="contact-actions" hidden={!hasContact}>
        {email ? (
          <a className="btn btn-primary" href={`mailto:${email}`}>
            {email}
          </a>
        ) : null}
        {whatsapp ? (
          <a className="btn btn-ghost" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        ) : null}
      </div>
      <div className="actions">
        <Link className="btn btn-ghost" href="/guide">
          Short guide
        </Link>
        <Link className="btn btn-ghost" href="/">
          The pitch
        </Link>
      </div>
    </div>
  );
}
