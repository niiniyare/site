"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Copy, ExternalLink } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { site, whatsappHref } from "@/config/site";
import {
  composeMessage, emptyEnquiry, isTopic, topicLabel, topics, validate,
  type Enquiry, type Errors, type Topic,
} from "@/lib/contact";
import { cn } from "@/lib/cn";

const inputClass =
  "w-full rounded border border-slate-300 bg-white px-3.5 text-base text-slate-900 transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100 focus:outline-none aria-invalid:border-rose-600";

type TextKey = "name" | "business" | "phone" | "email" | "message";

function Field({ label, error, optional, className, children }: {
  label: string; error?: string; optional?: boolean; className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">
        {label}
        {optional && <span className="font-medium text-slate-500"> (optional)</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined })}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-rose-700">{error}</p>}
    </div>
  );
}

/** Validates locally, then hands the message to the visitor's email app or WhatsApp. */
export function ContactForm() {
  const fromQuery = useSearchParams().get("topic");
  const [values, setValues] = useState<Enquiry>(emptyEnquiry);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);

  const choose = (topic: Topic) => {
    setValues((v) => ({ ...v, topic }));
    setReady(false);
  };

  // Preselect the topic carried by the link that led here
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("topic");
    if (isTopic(fromUrl)) choose(fromUrl);
  }, [fromQuery]);

  useEffect(() => {
    if (ready) result.current?.focus();
  }, [ready]);

  function update<K extends keyof Enquiry>(key: K, value: Enquiry[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    setReady(false);
    setCopied("");
    // Clear errors as soon as they are fixed, without adding new ones while typing
    if (Object.keys(errors).length) {
      const fresh = validate(next);
      setErrors((old) => Object.fromEntries(Object.entries(fresh).filter(([k]) => k in old)));
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      form.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    setReady(true);
  }

  const message = composeMessage(values);
  const viaEmail = values.channel === "email";
  const href = viaEmail
    ? `mailto:${site.email}?subject=${encodeURIComponent(`${site.name}: ${topicLabel(values.topic)}`)}&body=${encodeURIComponent(message)}`
    : whatsappHref(message);

  const text = (key: TextKey, type: string, autoComplete: string) => (
    props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string },
  ) => (
    <input {...props} name={key} type={type} autoComplete={autoComplete} value={values[key]}
      onChange={(e) => update(key, e.target.value)} className={cn(inputClass, "h-12")} />
  );

  return (
    <form ref={form} noValidate onSubmit={submit} aria-label="Contact the team" className="rounded-panel border border-slate-200 bg-white p-6 text-left shadow-lift sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>{text("name", "text", "name")}</Field>
        <Field label="Business name" error={errors.business}>{text("business", "text", "organization")}</Field>
        <Field label="Phone number" error={errors.phone}>{text("phone", "tel", "tel")}</Field>
        <Field label="Email address" error={errors.email} optional={values.channel === "whatsapp"}>
          {text("email", "email", "email")}
        </Field>
        <Field label="What do you need?" className="sm:col-span-2">
          {(props) => (
            <select {...props} name="topic" value={values.topic} onChange={(e) => update("topic", e.target.value as Topic)} className={cn(inputClass, "h-12")}>
              {topics.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          )}
        </Field>
        <Field label="Message" error={errors.message} className="sm:col-span-2">
          {(props) => (
            <textarea {...props} name="message" rows={4} value={values.message} onChange={(e) => update("message", e.target.value)} className={cn(inputClass, "py-3")} />
          )}
        </Field>
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-semibold text-slate-800">Send with</legend>
          <div className="flex gap-5">
            {(["email", "whatsapp"] as const).map((channel) => (
              <label key={channel} className="flex cursor-pointer items-center gap-2 py-1 text-sm font-semibold">
                <input type="radio" name="channel" value={channel} checked={values.channel === channel} onChange={() => update("channel", channel)} className="size-4 accent-brand-700" />
                {channel === "email" ? "Email" : "WhatsApp"}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <button type="submit" className={buttonClass("navy", "lg", "mt-5 w-full")}>Prepare my message</button>
      <p className="mt-3 text-center text-xs text-slate-500">
        This website stores nothing. You send the message yourself from {viaEmail ? "your email app" : "WhatsApp"}.
        {viaEmail && site.isPlaceholderEmail && " The address shown is a placeholder."}
        {!viaEmail && !site.whatsapp && " No business number is set, so WhatsApp will ask you to pick a contact."}
      </p>
      {ready && (
        <div ref={result} tabIndex={-1} role="status" className="mt-5 animate-swap rounded-card border border-emerald-200 bg-emerald-50 p-4 text-center">
          <p className="font-semibold text-slate-900">Your message is ready, but not yet sent.</p>
          <div className="mt-3 flex flex-col justify-center gap-2.5 sm:flex-row">
            <a href={href} target={viaEmail ? undefined : "_blank"} rel="noopener noreferrer" className={buttonClass("navy", "sm")}>
              <ExternalLink className="size-4" aria-hidden />
              Open {viaEmail ? "email app" : "WhatsApp"}
            </a>
            <button type="button" className={buttonClass("outline", "sm")}
              onClick={() => navigator.clipboard.writeText(message).then(
                () => setCopied("Copied."),
                () => setCopied("Copying was blocked by the browser."),
              )}>
              <Copy className="size-4" aria-hidden /> Copy message
            </button>
          </div>
          {copied && <p className="mt-2 text-sm font-semibold">{copied}</p>}
        </div>
      )}
    </form>
  );
}
