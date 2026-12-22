"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          res.status === 400 && json.error
            ? json.error
            : "That didn't go through. Please try again.",
        );
      }
      setEmail("");
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="text-text-primary">
        You&apos;re on the list. Thanks for signing up!
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 w-full max-w-md"
    >
      <div className="flex flex-wrap gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          autoComplete="email"
          required
          className="flex-1 min-w-[200px] bg-sheet border border-rule text-text-primary text-base px-4 py-3 rounded-[2px] outline-none focus:border-accent placeholder:text-text-muted transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-ink"
        >
          {status === "loading" ? "Signing up…" : "Sign up"}
        </button>
      </div>
      {/* Hidden from people; catches bots that fill in every field. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-seal">
          {error}
        </p>
      )}
    </form>
  );
}
