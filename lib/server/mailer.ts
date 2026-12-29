import "server-only";
import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/data/site";

export interface MailSendResult {
  sent: boolean;
  reason?: string;
}

export interface EnquiryEmailPayload {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
}

/* ── Palette mirrors Pure White theme in app/globals.css ── */
const THEME = {
  bg: "#f5f4f2",
  card: "#ffffff",
  surface: "#faf9f7",
  border: "#e5e5e3",
  fg: "#121212",
  inkSecondary: "#424240",
  inkMuted: "#696966",
  brand: "#e04a14",
  brandBright: "#f45d22",
  brandInk: "#c63e0d",
  brandSoft: "#fff0e9",
  brandBorder: "#f8c2ac",
} as const;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getGmailCredentials(): { user: string; pass: string } | null {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_PASS?.trim();
  if (!user || !pass) return null;
  return { user, pass };
}

function createTransporter(user: string, pass: string) {
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export function isMailerConfigured(): boolean {
  return getGmailCredentials() !== null;
}

function renderEmailShell({
  preheader,
  badgeLabel,
  headline,
  bodyHtml,
  footerNote,
}: {
  preheader: string;
  badgeLabel: string;
  headline: string;
  bodyHtml: string;
  footerNote: string;
}): string {
  const fontStack =
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  const year = new Date().getFullYear();

  const socialLinks = [
    siteConfig.contacts.github
      ? `<a href="${escapeHtml(siteConfig.contacts.github)}" style="color:${THEME.inkMuted};text-decoration:none;font-weight:500;">GitHub</a>`
      : null,
    siteConfig.contacts.linkedin
      ? `<a href="${escapeHtml(siteConfig.contacts.linkedin)}" style="color:${THEME.inkMuted};text-decoration:none;font-weight:500;">LinkedIn</a>`
      : null,
    siteConfig.contacts.x
      ? `<a href="${escapeHtml(siteConfig.contacts.x)}" style="color:${THEME.inkMuted};text-decoration:none;font-weight:500;">X</a>`
      : null,
  ].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(headline)}</title>
</head>
<body style="margin:0;padding:0;background-color:${THEME.bg};font-family:${fontStack};color:${THEME.fg};-webkit-font-smoothing:antialiased;">
  <!-- Hidden preview text -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${escapeHtml(preheader)}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${THEME.bg};padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:${THEME.card};border:1px solid ${THEME.border};border-radius:24px;overflow:hidden;box-shadow:0 18px 42px -26px rgba(18,18,18,0.18);">
          <!-- Top orange accent bar -->
          <tr>
            <td height="5" style="height:5px;line-height:5px;font-size:0;background:${THEME.brand};background-image:linear-gradient(90deg, ${THEME.brand} 0%, ${THEME.brandBright} 100%);">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding:28px 32px 20px 32px;border-bottom:1px solid ${THEME.border};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" valign="middle" width="40" height="40" style="width:40px;height:40px;border-radius:12px;background:${THEME.brand};background-image:linear-gradient(135deg, ${THEME.brandBright} 0%, ${THEME.brand} 100%);color:#ffffff;font-weight:800;font-size:15px;letter-spacing:-0.04em;text-align:center;">
                          DS
                        </td>
                        <td style="padding-left:12px;" valign="middle">
                          <div style="font-size:16px;font-weight:700;letter-spacing:-0.02em;color:${THEME.fg};line-height:1.15;">
                            ${escapeHtml(siteConfig.name)}
                          </div>
                          <div style="font-size:11.5px;color:${THEME.inkMuted};margin-top:2px;line-height:1.2;">
                            Software Engineer &middot; Consultant
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;background-color:${THEME.brandSoft};border:1px solid ${THEME.brandBorder};color:${THEME.brandInk};font-size:10.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;white-space:nowrap;">
                      ${escapeHtml(badgeLabel)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 14px 0;font-size:26px;font-weight:800;letter-spacing:-0.03em;line-height:1.18;color:${THEME.fg};">
                ${headline}
              </h1>
              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;background-color:${THEME.surface};border-top:1px solid ${THEME.border};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-size:12px;color:${THEME.inkMuted};line-height:1.6;">
                    ${footerNote}
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:12px;font-size:11.5px;color:${THEME.inkMuted};">
                    &copy; ${year} ${escapeHtml(siteConfig.copyrightName)} &middot; ${escapeHtml(siteConfig.location)} &middot; Working Worldwide
                    ${
                      socialLinks.length > 0
                        ? `<div style="margin-top:6px;">${socialLinks.join(` &nbsp;&middot;&nbsp; `)}</div>`
                        : ""
                    }
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderDetailRow(label: string, valueHtml: string, isLast = false): string {
  const border = isLast ? "" : `border-bottom:1px solid ${THEME.border};`;
  return `
    <tr>
      <td valign="top" style="padding:11px 14px;width:120px;font-size:11.5px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${THEME.inkMuted};${border}">
        ${escapeHtml(label)}
      </td>
      <td valign="top" style="padding:11px 14px;font-size:13.5px;color:${THEME.fg};font-weight:500;line-height:1.45;${border}">
        ${valueHtml}
      </td>
    </tr>
  `;
}

export async function sendEnquiryEmails(payload: EnquiryEmailPayload): Promise<{
  owner: MailSendResult;
  customer: MailSendResult;
}> {
  const creds = getGmailCredentials();
  if (!creds) {
    return {
      owner: { sent: false, reason: "GMAIL_USER or GMAIL_PASS is not configured." },
      customer: { sent: false, reason: "GMAIL_USER or GMAIL_PASS is not configured." },
    };
  }

  const transporter = createTransporter(creds.user, creds.pass);
  const fromHeader = `"${siteConfig.name}" <${creds.user}>`;

  const safeName = escapeHtml(payload.name);
  const safeCompany = payload.company ? escapeHtml(payload.company) : "—";
  const safeEmail = escapeHtml(payload.email);
  const safePhone = payload.phone ? escapeHtml(payload.phone) : "—";
  const safeService = escapeHtml(payload.service);
  const safeBudget = escapeHtml(payload.budget);
  const safeTimeline = escapeHtml(payload.timeline);
  const safeId = escapeHtml(payload.id);
  const safeDescription = escapeHtml(payload.description).replace(/\n/g, "<br/>");

  const hasLiveSite =
    Boolean(siteConfig.siteUrl) && !siteConfig.siteUrl.includes("example.com");

  const replyHref = `mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent(`Re: ${payload.service} enquiry`)}`;
  const adminHref = hasLiveSite ? `${siteConfig.siteUrl}/admin` : null;

  /* ── Owner notification email ── */
  const ownerBody = `
    <p style="margin:0 0 22px 0;font-size:14.5px;line-height:1.65;color:${THEME.inkSecondary};">
      You received a new enquiry via your portfolio contact form. It has been saved to MongoDB with reference <code style="background:${THEME.surface};border:1px solid ${THEME.border};border-radius:6px;padding:1px 6px;font-size:12px;color:${THEME.fg};">${safeId}</code>.
    </p>

    <!-- Highlight pills -->
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px 0;">
      <tr>
        <td style="padding:0 8px 8px 0;">
          <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:${THEME.brandSoft};border:1px solid ${THEME.brandBorder};font-size:12px;font-weight:600;color:${THEME.brandInk};">
            ${safeService}
          </span>
        </td>
        <td style="padding:0 8px 8px 0;">
          <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:${THEME.surface};border:1px solid ${THEME.border};font-size:12px;font-weight:500;color:${THEME.inkSecondary};">
            ${safeBudget}
          </span>
        </td>
        <td style="padding:0 0 8px 0;">
          <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:${THEME.surface};border:1px solid ${THEME.border};font-size:12px;font-weight:500;color:${THEME.inkSecondary};">
            ${safeTimeline}
          </span>
        </td>
      </tr>
    </table>

    <!-- Structured details table -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${THEME.border};border-radius:16px;overflow:hidden;border-collapse:separate;margin:0 0 20px 0;">
      ${renderDetailRow("From", safeName)}
      ${renderDetailRow("Company", safeCompany)}
      ${renderDetailRow("Email", `<a href="mailto:${safeEmail}" style="color:${THEME.brandInk};text-decoration:none;font-weight:600;">${safeEmail}</a>`)}
      ${renderDetailRow("Phone", safePhone, true)}
    </table>

    <!-- Message box -->
    <div style="background:${THEME.surface};border:1px solid ${THEME.border};border-left:3px solid ${THEME.brand};border-radius:14px;padding:16px 18px;margin:0 0 24px 0;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${THEME.brandInk};margin-bottom:8px;">
        Project / Role Message
      </div>
      <div style="font-size:14px;line-height:1.7;color:${THEME.inkSecondary};">
        ${safeDescription}
      </div>
    </div>

    <!-- Action buttons -->
    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="padding-right:10px;">
          <a href="${replyHref}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:${THEME.brand};background-image:linear-gradient(135deg, ${THEME.brandBright} 0%, ${THEME.brand} 100%);color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;">
            Reply to ${safeName} &rarr;
          </a>
        </td>
        ${
          adminHref
            ? `<td>
                 <a href="${escapeHtml(adminHref)}" style="display:inline-block;padding:11px 20px;border-radius:999px;background:${THEME.card};border:1px solid ${THEME.border};color:${THEME.fg};font-size:13px;font-weight:600;text-decoration:none;">
                   Open Admin
                 </a>
               </td>`
            : ""
        }
      </tr>
    </table>
  `;

  const ownerHtml = renderEmailShell({
    preheader: `New ${payload.service} enquiry from ${payload.name}`,
    badgeLabel: "New Enquiry",
    headline: `New note from <span style="color:${THEME.brand};">${safeName}</span>`,
    bodyHtml: ownerBody,
    footerNote:
      "Tip: Hitting Reply in your email client sends directly to the sender's address.",
  });

  /* ── Customer confirmation email ── */
  const customerBody = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.7;color:${THEME.inkSecondary};">
      Thanks for reaching out! I've received your note regarding <strong style="color:${THEME.fg};">${safeService}</strong> and will get back to you personally with thoughtful next steps.
    </p>
    <p style="margin:0 0 22px 0;font-size:14.5px;line-height:1.7;color:${THEME.inkSecondary};">
      No automated funnels, no middlemen &mdash; you'll hear straight from me.
    </p>

    <!-- Warm peach-cream summary card matching portfolio CTA surface -->
    <div style="background:${THEME.brandSoft};border:1px solid ${THEME.brandBorder};border-radius:18px;padding:20px 22px;margin:0 0 24px 0;">
      <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${THEME.brandInk};margin-bottom:12px;">
        Summary of your enquiry
      </div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;">
        <tr>
          <td style="padding:4px 0;font-size:13px;color:${THEME.inkMuted};width:96px;">Service</td>
          <td style="padding:4px 0;font-size:13px;font-weight:700;color:${THEME.fg};">${safeService}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;font-size:13px;color:${THEME.inkMuted};">Budget</td>
          <td style="padding:4px 0;font-size:13px;font-weight:600;color:${THEME.fg};">${safeBudget}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;font-size:13px;color:${THEME.inkMuted};">Timeline</td>
          <td style="padding:4px 0;font-size:13px;font-weight:600;color:${THEME.fg};">${safeTimeline}</td>
        </tr>
      </table>
      <div style="border-top:1px solid ${THEME.brandBorder};padding-top:12px;font-size:13.5px;line-height:1.68;color:${THEME.inkSecondary};">
        ${safeDescription}
      </div>
    </div>

    <!-- What happens next -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${THEME.border};border-radius:16px;padding:16px 18px;margin:0 0 24px 0;background:${THEME.card};">
      <tr>
        <td style="padding:14px 18px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${THEME.inkMuted};margin-bottom:8px;">
            What happens next
          </div>
          <div style="font-size:13.5px;line-height:1.7;color:${THEME.inkSecondary};">
            <strong style="color:${THEME.brandInk};">01.</strong> I review your scope, goals, or role details.<br/>
            <strong style="color:${THEME.brandInk};">02.</strong> I reply directly with honest feedback or clarifying questions.<br/>
            <strong style="color:${THEME.brandInk};">03.</strong> If it's a great fit, we hop on a quick intro call.
          </div>
        </td>
      </tr>
    </table>

    <!-- CTA -->
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px 0;">
      <tr>
        ${
          hasLiveSite
            ? `<td style="padding-right:10px;">
                 <a href="${escapeHtml(siteConfig.siteUrl)}/projects" style="display:inline-block;padding:12px 22px;border-radius:999px;background:${THEME.brand};background-image:linear-gradient(135deg, ${THEME.brandBright} 0%, ${THEME.brand} 100%);color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;">
                   Explore Selected Work &rarr;
                 </a>
               </td>`
            : siteConfig.contacts.linkedin
              ? `<td style="padding-right:10px;">
                   <a href="${escapeHtml(siteConfig.contacts.linkedin)}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:${THEME.brand};background-image:linear-gradient(135deg, ${THEME.brandBright} 0%, ${THEME.brand} 100%);color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;">
                     Connect on LinkedIn &rarr;
                   </a>
                 </td>`
              : ""
        }
        ${
          siteConfig.contacts.github
            ? `<td>
                 <a href="${escapeHtml(siteConfig.contacts.github)}" style="display:inline-block;padding:11px 20px;border-radius:999px;background:${THEME.card};border:1px solid ${THEME.border};color:${THEME.fg};font-size:13px;font-weight:600;text-decoration:none;">
                   View GitHub
                 </a>
               </td>`
            : ""
        }
      </tr>
    </table>

    <p style="margin:0;font-size:14.5px;line-height:1.65;color:${THEME.inkSecondary};">
      Need to add something in the meantime? Just reply straight to this email.<br/>
      <span style="display:inline-block;margin-top:12px;color:${THEME.fg};font-weight:700;">Talk soon,</span><br/>
      <strong style="color:${THEME.brand};font-size:15px;">${escapeHtml(siteConfig.name)}</strong>
    </p>
  `;

  const customerHtml = renderEmailShell({
    preheader: `I've received your ${payload.service} enquiry and will reply directly soon.`,
    badgeLabel: "Received",
    headline: `Hey ${safeName}, <span style="color:${THEME.brand};">got your note!</span>`,
    bodyHtml: customerBody,
    footerNote: `You're receiving this confirmation because you submitted the contact form on ${escapeHtml(siteConfig.name)}'s portfolio. Reference ID: ${safeId}.`,
  });

  const ownerPromise = transporter
    .sendMail({
      from: fromHeader,
      to: creds.user,
      replyTo: payload.email,
      subject: `New enquiry from ${payload.name} — ${payload.service}`,
      text: [
        `New Portfolio Enquiry (ID: ${payload.id})`,
        `Name: ${payload.name}`,
        `Company: ${payload.company || "-"}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone || "-"}`,
        `Service: ${payload.service}`,
        `Budget: ${payload.budget}`,
        `Timeline: ${payload.timeline}`,
        "",
        payload.description,
      ].join("\n"),
      html: ownerHtml,
    })
    .then((): MailSendResult => ({ sent: true }))
    .catch((err: unknown): MailSendResult => {
      console.error("Failed to send owner enquiry email:", err);
      return { sent: false, reason: "Owner notification email failed." };
    });

  const customerPromise = transporter
    .sendMail({
      from: fromHeader,
      to: payload.email,
      replyTo: creds.user,
      subject: `Got your note, ${payload.name} — ${siteConfig.name}`,
      text: [
        `Hey ${payload.name},`,
        "",
        `Thanks for reaching out! I've received your enquiry about ${payload.service} and will reply directly soon.`,
        "",
        `Summary:`,
        `- Service: ${payload.service}`,
        `- Budget: ${payload.budget}`,
        `- Timeline: ${payload.timeline}`,
        "",
        payload.description,
        "",
        `What happens next:`,
        `01. I review your scope, goals, or role details.`,
        `02. I reply directly with honest feedback or clarifying questions.`,
        `03. If it's a great fit, we hop on a quick intro call.`,
        "",
        `Talk soon,`,
        siteConfig.name,
      ].join("\n"),
      html: customerHtml,
    })
    .then((): MailSendResult => ({ sent: true }))
    .catch((err: unknown): MailSendResult => {
      console.error("Failed to send customer confirmation email:", err);
      return { sent: false, reason: "Customer confirmation email failed." };
    });

  const [owner, customer] = await Promise.all([ownerPromise, customerPromise]);
  return { owner, customer };
}
