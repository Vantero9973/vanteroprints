// Sends contact form messages to the shop inbox through Resend's email API.
// Needs RESEND_API_KEY in the environment. Without it, the contact page
// shows only the email address and this route returns 503.

const TO = "vanteroprints@gmail.com";
const FROM =
  process.env.CONTACT_FROM_EMAIL || "vanteroprints <onboarding@resend.dev>";
const TOPICS = ["A print", "The print club", "A commission", "Something else"];

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return Response.json({ error: "Form not set up" }, { status: 503 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  // Bots fill in the hidden "website" field; people never see it.
  if (clean(body.website, 200)) return Response.json({ success: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const topic = TOPICS.includes(body.topic) ? body.topic : "Something else";
  const message = clean(body.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { error: "Please fill in your name, a valid email and a message." },
      { status: 400 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `${topic}: message from ${name}`,
      text: `${message}\n\n${name}\n${email}`,
    }),
  });

  if (!res.ok) {
    console.error("Contact form send failed:", res.status, await res.text());
    return Response.json({ error: "Send failed" }, { status: 502 });
  }

  return Response.json({ success: true });
}
