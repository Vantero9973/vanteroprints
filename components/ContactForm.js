"use client";

import { useState } from "react";

const TOPICS = ["A print", "The print club", "A commission", "Something else"];

const field =
  "w-full bg-sheet border border-rule rounded-[2px] px-4 py-3 text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topic }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          json.error && res.status === 400
            ? json.error
            : "Your message didn't send. Please try again, or email me directly.",
        );
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border-y border-rule py-10" role="status">
        <p className="font-display text-3xl mb-3">Message sent</p>
        <p className="text-text-secondary leading-relaxed">
          Thanks for writing. I&apos;ll reply to the email address you gave,
          usually within a few days.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="link text-text-primary mt-6 cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <fieldset>
        <legend className="text-sm text-text-secondary mb-3">
          What&apos;s it about?
        </legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label
              key={t}
              className={`border rounded-[2px] px-4 py-2.5 text-sm cursor-pointer transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent has-[:focus-visible]:outline-offset-2 ${
                topic === t
                  ? "border-accent bg-accent text-on-accent"
                  : "border-rule text-text-secondary hover:border-text-muted hover:text-text-primary"
              }`}
            >
              <input
                type="radio"
                name="topic-choice"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-sm text-text-secondary">Your name</span>
          <input
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={field}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm text-text-secondary">Your email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={field}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-text-secondary">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder={
            topic === "A commission"
              ? "What would you like, roughly what size, and when do you need it by?"
              : ""
          }
          className={field}
        />
      </label>

      {/* Hidden from people; catches bots that fill in every field. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-ink sm:w-auto w-full"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm text-seal">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
