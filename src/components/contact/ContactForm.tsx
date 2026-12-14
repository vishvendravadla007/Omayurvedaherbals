"use client";

import { Check, Copy, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { getWhatsAppNumber, isWhatsAppConfigured } from "@/lib/whatsapp";

const topics = [
  "A product in the collection",
  "Price & availability",
  "Label or pack details",
  "A general enquiry",
] as const;

/**
 * Front-end enquiry form. There is no backend by design: when the business
 * WhatsApp number is configured the completed message opens in WhatsApp;
 * until then the composed message is copied so it can be shared with the team.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState<string>(topics[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const composed = `Hello Omayurveda Herbals, my name is ${
    name.trim() || "(your name)"
  }. I would like to ask about: ${topic}.${
    message.trim() ? `\n\n${message.trim()}` : ""
  }`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isWhatsAppConfigured()) {
      const url = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(
        composed,
      )}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    try {
      await navigator.clipboard.writeText(composed);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest/75">
            Your name
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-forest/15 bg-cream-light px-4 text-sm text-ink placeholder:text-ink/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15"
            placeholder="How should we address you?"
          />
        </label>

        <label className="block">
          <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest/75">
            Enquiry type
          </span>
          <select
            name="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="mt-2 h-12 w-full rounded-xl border border-forest/15 bg-cream-light px-4 text-sm text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15"
          >
            {topics.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.2em] text-forest/75">
          Your message
        </span>
        <textarea
          name="message"
          rows={5}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setStatus("idle");
          }}
          className="mt-2 w-full resize-none rounded-xl border border-forest/15 bg-cream-light px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15"
          placeholder="Tell the team which product or detail you would like to ask about."
        />
      </label>

      <div className="flex flex-col gap-4 border-t border-forest/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[0.625rem] leading-relaxed text-ink/60">
          {isWhatsAppConfigured()
            ? "Your enquiry opens in WhatsApp with this message prepared."
            : "The official WhatsApp number is being confirmed. Your message will be copied, ready to share with the team."}
        </p>
        <Button type="submit" variant="forest" size="md" showArrow={false}>
          <Send className="size-3.5" aria-hidden="true" />
          Prepare enquiry
        </Button>
      </div>

      {status === "copied" || status === "error" ? (
        <div
          role="status"
          className="rounded-xl border border-forest/15 bg-sage-light px-4 py-3.5 text-[0.8125rem] leading-relaxed text-forest-deep"
        >
          <p className="flex items-center gap-2 font-semibold">
            {status === "copied" ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            {status === "copied"
              ? "Your message is copied."
              : "Copy the message below."}
          </p>
          <p className="mt-2 whitespace-pre-line text-forest-deep/80">
            {composed}
          </p>
          <p className="mt-2 text-[0.6875rem] text-forest/70">
            The WhatsApp number is being confirmed. You can paste this message
            into any channel the team shares once official details are
            published.
          </p>
        </div>
      ) : null}
    </form>
  );
}
