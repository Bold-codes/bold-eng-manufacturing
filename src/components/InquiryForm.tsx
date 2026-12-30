"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { InquiryContent } from "@/types/content";

interface InquiryFormProps {
  content: InquiryContent;
}

export function InquiryForm({ content }: InquiryFormProps) {
  const [intent, setIntent] = useState(content.intentPills[0] ?? "Product RFQ");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [volume, setVolume] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent,
          name,
          email,
          company,
          volume,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data?.error || "Unable to submit inquiry. Please try again.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setVolume("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 sm:p-8">
        <h3 className="text-lg font-semibold text-emerald-300">
          {content.confirmation.title}
        </h3>
        <p className="mt-2 text-sm text-[#cbd5e1] leading-relaxed">
          {content.confirmation.message}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-md border border-[#252f3f] bg-[#171e2a] px-4 py-2 text-xs font-medium text-[#f1f5f9] hover:border-blue-500/60 transition-colors"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <p className="mb-2.5 text-xs font-mono uppercase tracking-wider text-[#94a3b8]">
          Inquiry Type
        </p>
        <div className="flex flex-wrap gap-2">
          {content.intentPills.map((pill) => {
            const active = intent === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => setIntent(pill)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-blue-500 bg-blue-600/20 text-blue-300"
                    : "border-[#252f3f] bg-[#171e2a] text-[#94a3b8] hover:border-[#3b4a63] hover:text-[#f1f5f9]"
                )}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="mb-1.5 block text-xs font-medium text-[#cbd5e1]">
            {content.fields.nameLabel} *
          </label>
          <input
            id="inq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={content.fields.namePlaceholder}
            className="w-full rounded-md border border-[#252f3f] bg-[#0a0d12] px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#475569] focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="inq-email" className="mb-1.5 block text-xs font-medium text-[#cbd5e1]">
            {content.fields.emailLabel} *
          </label>
          <input
            id="inq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={content.fields.emailPlaceholder}
            className="w-full rounded-md border border-[#252f3f] bg-[#0a0d12] px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#475569] focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-company" className="mb-1.5 block text-xs font-medium text-[#cbd5e1]">
            {content.fields.companyLabel}
          </label>
          <input
            id="inq-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={content.fields.companyPlaceholder}
            className="w-full rounded-md border border-[#252f3f] bg-[#0a0d12] px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#475569] focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="inq-volume" className="mb-1.5 block text-xs font-medium text-[#cbd5e1]">
            {content.fields.volumeLabel}
          </label>
          <input
            id="inq-volume"
            type="text"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            placeholder={content.fields.volumePlaceholder}
            className="w-full rounded-md border border-[#252f3f] bg-[#0a0d12] px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#475569] focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="inq-message" className="mb-1.5 block text-xs font-medium text-[#cbd5e1]">
          {content.fields.messageLabel} *
        </label>
        <textarea
          id="inq-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={content.fields.messagePlaceholder}
          className="w-full rounded-md border border-[#252f3f] bg-[#0a0d12] px-3.5 py-2.5 text-sm text-[#f1f5f9] placeholder:text-[#475569] focus:border-blue-500 focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="rounded-md border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-60 transition-colors"
      >
        {status === "submitting" ? content.submittingLabel : content.submitLabel}
      </button>
    </form>
  );
}
