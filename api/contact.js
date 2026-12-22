// Vercel serverless function: POST /api/contact
// Sends the portfolio contact form to Het's inbox through Resend (https://resend.com).
// Needs the RESEND_API_KEY environment variable set in the Vercel project.
// CONTACT_TO (optional) overrides the inbox the message goes to.

const TO = process.env.CONTACT_TO || "hetmshah05@gmail.com";
const FROM = process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>";
const TOPICS = ["Full-time role", "Interview", "Freelance project", "Just saying hi"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  // Honeypot: "hp_x7" is a display:none field that people and browser autofill never fill; naive bots do.
  // (It was once named "company", which Chrome autofill filled in, so real messages were dropped.)
  if (clean(body.hp_x7, 200)) {
    console.warn("Honeypot tripped, message dropped", { email: clean(body.email, 200) });
    return res.status(200).json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);
  const topic = TOPICS.includes(body.topic) ? body.topic : "Message";

  if (!name || !EMAIL_RE.test(email) || message.length < 2) {
    return res.status(400).json({ ok: false, error: "Please fill in your name, a valid email and a message." });
  }
  if (!process.env.RESEND_API_KEY) {
    return res.status(500).json({ ok: false, error: "Mail is not configured yet." });
  }

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#201e1f;line-height:1.5">
      <p style="margin:0 0 4px;color:#fc4109;font-size:12px;letter-spacing:.1em;text-transform:uppercase">${esc(topic)} · via your portfolio</p>
      <p style="margin:0 0 16px"><b>${esc(name)}</b> &lt;<a href="mailto:${esc(email)}">${esc(email)}</a>&gt;</p>
      <div style="white-space:pre-wrap;border-left:3px solid #fc4109;padding:4px 0 4px 14px">${esc(message)}</div>
      <p style="margin:18px 0 0;color:#8a847b;font-size:12px">Hit reply to answer ${esc(name)} directly.</p>
    </div>`;
  const text = `${topic} · via your portfolio\n\nFrom: ${name} <${email}>\n\n${message}\n\n(Reply to this email to answer ${name} directly.)`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `${topic} · ${name} (portfolio)`,
        html,
        text,
      }),
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return res.status(502).json({ ok: false, error: "Could not send right now." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Send failed", err);
    return res.status(502).json({ ok: false, error: "Could not send right now." });
  }
};
