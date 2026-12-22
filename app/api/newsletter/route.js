// Adds newsletter signups to Resend contacts (Audience → Contacts), which you
// can email from Resend's Broadcasts. Needs RESEND_API_KEY with full access.
// If the contact can't be added, the signup is emailed to the shop inbox.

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

  const headers = {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };

  // Add to Resend's contacts (Audience → Contacts), which Broadcasts send to.
  const res = await fetch("https://api.resend.com/contacts", {
    method: "POST",
    headers,
    body: JSON.stringify({ email, unsubscribed: false }),
  });
  if (res.ok) return Response.json({ success: true });

  const detail = await res.text();
  if (/already exists/i.test(detail)) return Response.json({ success: true });
  console.error("Adding newsletter contact failed:", res.status, detail);

  // Couldn't add the contact (for example, a send-only API key): email the
  // signup to the shop inbox so nobody is lost.
  const fallback = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers,
    body: JSON.stringify({
      from: FROM,
      to: [INBOX],
      subject: "New newsletter signup",
      text: `${email} signed up for the newsletter on vanteroprints.com, but couldn't be added to Resend contacts automatically. Add them under Audience → Contacts.`,
    }),
  });

  if (!fallback.ok) {
    console.error(
      "Newsletter signup email failed:",
      fallback.status,
      await fallback.text(),
    );
    return Response.json({ error: "Failed" }, { status: 502 });
  }
  return Response.json({ success: true });
}
