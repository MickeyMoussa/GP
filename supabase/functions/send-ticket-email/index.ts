import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const EVENT_DAY_ORDER = ["jun_28", "jun_29", "jun_30", "jun_31"];
const TICKET_IMAGE_MAP: Record<
  string,
  { file: string; label: string }
> = {
  jun_28: { file: "day-1.png", label: "اليوم الأول" },
  jun_29: { file: "day-2.png", label: "اليوم الثاني" },
  jun_30: { file: "day-3.png", label: "اليوم الثالث" },
  jun_31: { file: "day-4.png", label: "اليوم الرابع" },
};

const normalizeString = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

const buildTicketImages = (siteUrl: string, dates: string[]) =>
  EVENT_DAY_ORDER.filter((day) => dates.includes(day))
    .map((day) => {
      const ticket = TICKET_IMAGE_MAP[day];
      if (!ticket) return null;
      return {
        src: `${siteUrl.replace(/\\/$/, "")}/tickets/${ticket.file}`,
        alt: `تذكرة ${ticket.label}`,
        label: ticket.label,
      };
    })
    .filter(Boolean) as Array<{ src: string; alt: string; label: string }>;

serve(async (request) => {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const payload = await request.json();
    const email = normalizeString(payload?.email).toLowerCase();
    const dates = Array.isArray(payload?.dates) ? payload.dates.filter(Boolean) : [];
    const firstName = normalizeString(payload?.firstName);
    const lastName = normalizeString(payload?.lastName);
    const siteUrl = normalizeString(payload?.siteUrl) || Deno.env.get("SITE_URL") || "";

    if (!email || dates.length === 0 || !siteUrl) {
      return new Response(JSON.stringify({ error: "Missing required fields." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const images = buildTicketImages(siteUrl, dates);
    const displayName = `${firstName} ${lastName}`.trim() || "ضيفنا";
    const labels = images.map((ticket) => ticket.label).join("، ");
    const greeting = `مرحبًا ${displayName}`;

    const html = `
      <!doctype html>
      <html lang="ar" dir="rtl">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>تذاكر Gaming+</title>
        </head>
        <body style="margin:0;padding:0;background:#0b0b0f;color:#ffffff;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0b0f;color:#ffffff;">
            <tr>
              <td align="center" style="padding:24px 16px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;">
                  <tr>
                    <td style="font-family:Arial, sans-serif;padding:8px 8px 16px;">
                      <h1 style="margin:0 0 8px;font-size:24px;">${greeting}</h1>
                      <p style="margin:0;font-size:14px;color:#d1d5db;">
                        تم تسجيلك في Gaming+. هذه تذاكرك حسب الأيام اللي اخترتها:
                        ${labels ? `(${labels})` : ""}
                      </p>
                    </td>
                  </tr>
                  ${images
                    .map(
                      (ticket) => `
                        <tr>
                          <td style="padding:0 8px 16px;">
                            <img src="${ticket.src}" alt="${ticket.alt}" style="width:100%;height:auto;border-radius:16px;display:block;" />
                          </td>
                        </tr>
                      `
                    )
                    .join("")}
                  <tr>
                    <td style="font-family:Arial, sans-serif;padding:8px;font-size:12px;color:#9ca3af;">
                      احتفظ بهذه التذاكر عند الدخول.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    const text = `تم تسجيلك في Gaming+. تذاكرك للأيام: ${labels || "غير محدد"}.`;

    const host = Deno.env.get("SMTP_HOST");
    const port = Number(Deno.env.get("SMTP_PORT") || "465");
    const user = Deno.env.get("SMTP_USER");
    const pass = Deno.env.get("SMTP_PASS");
    const from = Deno.env.get("SMTP_FROM") || user || "";
    const secure = Deno.env.get("SMTP_SECURE") === "true" || port === 465;

    if (!host || !user || !pass || !from) {
      return new Response(JSON.stringify({ error: "SMTP is not configured." }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const client = new SmtpClient();
    try {
      if (secure) {
        await client.connectTLS({ hostname: host, port, username: user, password: pass });
      } else {
        await client.connect({ hostname: host, port, username: user, password: pass });
      }

      await client.send({
        from,
        to: email,
        subject: "تذاكر Gaming+ الخاصة بك",
        content: text,
        html,
      });
    } finally {
      await client.close();
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Ticket email error", error);
    return new Response(JSON.stringify({ error: "Failed to send email." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
