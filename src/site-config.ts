const FALLBACK_DEMO = "/guide#open";

function safeHttp(value: string | undefined): string {
  if (!value?.trim()) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

export const demoUrl =
  safeHttp(process.env.NEXT_PUBLIC_DEMO_URL) || FALLBACK_DEMO;

export const demoIsExternal = /^https?:\/\//.test(demoUrl);

export const siteContact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  whatsapp: (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "").replace(/\D/g, ""),
};
