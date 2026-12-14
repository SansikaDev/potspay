const DEFAULT_DEMO = "https://postpay-xi.vercel.app/onboarding";

function safeHttp(value: string | undefined): string {
  if (!value?.trim()) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

/** Public web-app URL. Override with NEXT_PUBLIC_DEMO_URL on Vercel if needed. */
export const demoUrl = safeHttp(process.env.NEXT_PUBLIC_DEMO_URL) || DEFAULT_DEMO;

export const demoIsExternal = /^https?:\/\//.test(demoUrl);

export const siteContact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  whatsapp: (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "").replace(/\D/g, ""),
};
