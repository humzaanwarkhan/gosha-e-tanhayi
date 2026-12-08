"use client";
import { useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Please try again.");
      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err.message);
    }
  }

  return (
    <form className="subscribe-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="subscriber-email">Email address</label>
      <input
        id="subscriber-email"
        type="email"
        required
        maxLength={254}
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button disabled={status === "loading"}>
        {status === "loading" ? "Joining…" : "Notify me"}
      </button>
      <p className={`form-message ${status}`} aria-live="polite">
        {message || "Free. Occasional. You can ask to be removed anytime."}
      </p>
    </form>
  );
}