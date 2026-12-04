import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "../../motion/gsap";
import { PERSONAL_INFO } from "../../data/portfolioData";
import { downloadResume } from "../../utils/resumeDownload";
import { SOCIAL_LINKS } from "../layout/Footer";

// FormSubmit's AJAX endpoint returns JSON, so success can actually be checked
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

function Field({ label, id, as = "input", ...props }) {
  const Tag = as;
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-silver">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        {...props}
        className="mt-2 block w-full rounded border border-ink-high bg-ink-raised px-4 py-3 text-base text-ivory placeholder:text-ash focus:border-gold focus:outline-none"
      />
    </div>
  );
}

export default function Contact() {
  const root = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".contact-title",
          { "--wdth": 75 },
          {
            "--wdth": 120,
            ease: "none",
            scrollTrigger: { trigger: ".contact-title", start: "top 90%", end: "top 35%", scrub: true },
          }
        );
      });
    },
    { scope: root }
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Portfolio message from ${data.name}` }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || String(body.success) === "false") throw new Error(body.message || res.statusText);
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error("Contact form failed:", err);
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="frame pb-21 pt-21">
      <h2 className="section-title mb-8">Contact</h2>
      <p
        id="contact-title"
        className="contact-title display font-bold text-ivory"
        style={{ "--wdth": 120, fontSize: "clamp(3.4rem, 11vw, 11rem)", lineHeight: 0.88 }}
      >
        Let&apos;s build
        <br />
        something.
      </p>

      <div className="grid-12 mt-16 gap-y-14">
        <div className="col-span-12 space-y-8 md:col-span-5">
          <p className="text-lg text-silver">
            I&apos;m open to software engineering and AI roles. Write to me directly or use the form.
          </p>
          <div>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="link break-words text-lg">
              {PERSONAL_INFO.email}
            </a>
            <button type="button" onClick={copyEmail} className="ml-4 min-h-[44px] text-sm text-silver hover:text-ivory">
              {copied ? "Copied" : "Copy"}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-base">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a className="link link-quiet" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={downloadResume} className="btn btn-ghost">
            Download résumé (PDF)
          </button>
        </div>

        <form onSubmit={onSubmit} className="col-span-12 space-y-6 md:col-span-6 md:col-start-7" noValidate={false}>
          <Field label="Name" id="name" autoComplete="name" required />
          <Field label="Email" id="email" type="email" autoComplete="email" required />
          <Field label="Message" id="message" as="textarea" rows={5} required />
          <div className="flex flex-wrap items-center gap-6">
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" && <span className="text-gold-light">Message sent. I&apos;ll reply by email.</span>}
              {status === "error" && (
                <span className="text-silver">
                  The message didn&apos;t send. Email me at{" "}
                  <a className="link" href={`mailto:${PERSONAL_INFO.email}`}>
                    {PERSONAL_INFO.email}
                  </a>{" "}
                  instead.
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
