// Adds newsletter signups to a Resend audience (contact list) you can email
// from Resend's Broadcasts.
//
// Needs RESEND_API_KEY and RESEND_AUDIENCE_ID (Resend → Audiences → copy ID).
// Without RESEND_AUDIENCE_ID, each signup is emailed to the shop inbox instead
// so no one is lost while the list is being set up.

const INBOX = "vanteroprints@gmail.com";
const FROM =
  process.env.CONTACT_FROM_EMAIL || "vanteroprints <onboarding@resend.dev>";

export async function POST(req) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Not set up" }, { status: 503 });

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  // Bots fill in the hidden "website" field; people never see it.
  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ success: true });
  }

  const email =
    typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { error: "Please enter a valid email." },
      { status: 400 },
    );
  }

  const audience = process.env.RESEND_AUDIENCE_ID;
  const res = audience
    ? await fetch(`https://api.resend.com/audiences/${audience}/contacts`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, unsubscribed: false }),
      })
    : await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: FROM,
          to: [INBOX],
          subject: "New newsletter signup",
          text: `${email} signed up for the newsletter on vanteroprints.com.`,
        }),
      });

  if (!res.ok) {
    console.error("Newsletter signup failed:", res.status, await res.text());
    return Response.json({ error: "Failed" }, { status: 502 });
  }
  return Response.json({ success: true });
}
