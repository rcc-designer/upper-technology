"use client";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { href, type Locale } from "@/lib/routes";
import type { Content, Service } from "@/content/en";
import { track } from "./analytics";
declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: Record<string, unknown>,
      ) => string;
      reset: (id: string) => void;
      remove: (id: string) => void;
    };
  }
}
export function AuditForm({
  locale,
  kind = "audit",
  copy: t,
  services,
}: {
  locale: Locale;
  kind?: "audit" | "contact";
  copy: Content["form"];
  services: Pick<Service, "key" | "title">[];
}) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [ready, setReady] = useState(false);
  const started = useRef(0),
    submission = useRef(""),
    box = useRef<HTMLDivElement>(null),
    widget = useRef<string | null>(null),
    errorBox = useRef<HTMLParagraphElement>(null),
    successHeading = useRef<HTMLHeadingElement>(null);
  const sent = status === "sent";
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    started.current = Date.now();
    submission.current = crypto.randomUUID();
  }, []);
  useEffect(() => {
    const container = box.current;
    const provider = window.turnstile;
    if (!ready || !key || !container || !provider || sent) return;
    let size: "normal" | "compact" | undefined;
    function renderChallenge() {
      if (!container || !provider) return;
      const nextSize = container.clientWidth < 300 ? "compact" : "normal";
      if (size === nextSize) return;
      if (widget.current) {
        provider.remove(widget.current);
        setToken("");
      }
      size = nextSize;
      widget.current = provider.render(container, {
        sitekey: key,
        action: "audit",
        language: locale,
        theme: "light",
        size,
        callback: (value: string) => setToken(value),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    }
    renderChallenge();
    const observer = new ResizeObserver(renderChallenge);
    observer.observe(container);
    return () => {
      observer.disconnect();
      if (widget.current) provider.remove(widget.current);
      widget.current = null;
    };
  }, [ready, key, locale, sent]);
  useEffect(() => {
    if (sent) successHeading.current?.focus();
  }, [sent]);
  function showError(message: string) {
    setStatus("idle");
    setError(message);
    setTimeout(() => errorBox.current?.focus(), 0);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setError("");
    const data = new FormData(e.currentTarget);
    const input = {
      name: data.get("name"),
      company: data.get("company"),
      email: data.get("email"),
      website: data.get("website"),
      service: data.get("service"),
      message: data.get("message"),
      consent: data.get("consent") === "on",
      companyFax: data.get("companyFax"),
      locale,
      kind,
      startedAt: started.current,
      submissionId: submission.current,
      turnstileToken: token,
    };
    setStatus("sending");
    try {
      const { auditSchema } = await import("@/lib/validation");
      if (!auditSchema.safeParse(input).success) {
        showError(t.invalid);
        return;
      }
      if (key && !token) {
        showError(t.challenge);
        return;
      }
      const r = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const result = await r.json();
      if (!r.ok || !result.ok) {
        showError(
          result.code === "limited"
            ? t.limited
            : result.code === "challenge"
              ? t.challenge
              : result.code === "invalid"
                ? t.invalid
                : t.unavailable,
        );
        setToken("");
        if (widget.current) window.turnstile?.reset(widget.current);
        return;
      }
      setStatus("sent");
      track(kind === "audit" ? "audit_submit" : "contact_submit");
    } catch {
      showError(t.error);
    }
  }
  return (
    <div className="form-container">
      {key && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setReady(true)}
        />
      )}
      {status === "sent" ? (
        <div className="success" role="status">
          <span className="success-mark" aria-hidden="true">
            ✓
          </span>
          <h2 ref={successHeading} tabIndex={-1}>
            {t.sentTitle}
          </h2>
          <p>{t.sent}</p>
          <button
            className="button"
            onClick={() => {
              setStatus("idle");
              started.current = Date.now();
              submission.current = crypto.randomUUID();
              setToken("");
            }}
          >
            {t.retry}
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <p className="form-note">{t.required}</p>
          <div className="form-grid">
            <label>
              {t.name} *
              <input
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
              />
            </label>
            <label>
              {t.company} *
              <input
                name="company"
                autoComplete="organization"
                required
                minLength={2}
                maxLength={120}
              />
            </label>
            <label>
              {t.email} *
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
            <label>
              {t.website} <span>({t.optional})</span>
              <input
                type="url"
                name="website"
                autoComplete="url"
                placeholder="https://"
                maxLength={300}
              />
            </label>
          </div>
          <label>
            {t.service} *
            <select name="service" defaultValue="unsure" required>
              <option value="unsure">{t.unsure}</option>
              {services.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t.message} *
            <textarea
              name="message"
              rows={4}
              required
              minLength={10}
              maxLength={2000}
              aria-describedby="message-help"
            />
          </label>
          <p id="message-help" className="form-note">
            {t.messageHint}
          </p>
          <div className="honeypot" aria-hidden="true">
            <label>
              Fax
              <input name="companyFax" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div className="consent">
            <input id="audit-consent" name="consent" type="checkbox" required />
            <div>
              <label htmlFor="audit-consent">{t.consent}</label>{" "}
              <Link href={href(locale, "privacy")}>{t.privacy}</Link>
            </div>
          </div>
          <div ref={box} />
          {error && (
            <p ref={errorBox} tabIndex={-1} className="form-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="button submit"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? t.sending : t.send}
          </button>
        </form>
      )}
    </div>
  );
}
