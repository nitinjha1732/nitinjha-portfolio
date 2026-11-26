"use client";

import { useEffect, useRef, useState, FormEvent } from "react";

type FormStatus = {
  type: "success" | "error";
  message: string;
} | null;

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<FormStatus>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setLoading(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      form.reset();

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      timeoutRef.current = setTimeout(() => {
        setStatus(null);
        timeoutRef.current = null;
      }, 4000);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition duration-200 placeholder:text-gray-500 focus:border-violet-400 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/10";

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="container-custom">
        {/* SECTION HEADING */}
        <div className="mb-14">
          <p className="text-sm tracking-widest text-violet-400">
            06 / CONTACT
          </p>

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Let's <span className="gradient-text">Connect.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-gray-400">
            Have a job opportunity, project idea, or want to connect?
            Feel free to send me a message. I'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* CONTACT INFORMATION */}
          <div>
            <h3 className="text-2xl font-semibold">
              Get in touch
            </h3>

            <p className="mt-4 max-w-md leading-8 text-gray-400">
              I'm open to junior software developer opportunities,
              full-stack development roles, collaborations, and
              interesting conversations.
            </p>

            {/* AVAILABILITY */}
            <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-green-400/20 bg-green-400/[0.05] px-4 py-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

              <span className="text-sm text-green-300">
                Open to Software Developer Opportunities
              </span>
            </div>

            {/* CONTACT DETAILS */}
            <div className="mt-10 space-y-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                  Email Address
                </p>

                <a
                  href="mailto:nitinjha1732@gmail.com"
                  className="mt-2 inline-block text-sm text-violet-300 transition hover:text-white"
                >
                  nitinjha1732@gmail.com ↗
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                  GitHub
                </p>

                <a
                  href="https://github.com/nitinjha1732"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm text-violet-300 transition hover:text-white"
                >
                  github.com/nitinjha1732 ↗
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                  LinkedIn
                </p>

                <a
                  href="https://www.linkedin.com/in/nitinjha1732/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm text-violet-300 transition hover:text-white"
                >
                  View LinkedIn Profile ↗
                </a>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <form
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-7">
              <h3 className="text-xl font-semibold">
                Send Me a Message
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                I'll get back to you as soon as possible.
              </p>
            </div>

            {/* NAME AND EMAIL */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  maxLength={100}
                  autoComplete="name"
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  maxLength={254}
                  autoComplete="email"
                  required
                  disabled={loading}
                  className={inputClass}
                />
              </div>
            </div>

            {/* SUBJECT */}
            <div className="mt-6">
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Job opportunity, collaboration, etc."
                maxLength={150}
                required
                disabled={loading}
                className={inputClass}
              />
            </div>

            {/* MESSAGE */}
            <div className="mt-6">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={5000}
                placeholder="Write your message here..."
                required
                disabled={loading}
                className={`${inputClass} resize-y`}
              />
            </div>

            {/* SUCCESS / ERROR MESSAGE */}
            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 rounded-xl border p-4 text-sm ${
                  status.type === "success"
                    ? "border-green-500/30 bg-green-500/10 text-green-300"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
                }`}
              >
                {status.message}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Sending Message...
                </>
              ) : (
                "Send Message ↗"
              )}
            </button>

            <p className="mt-4 text-xs text-gray-500">
              Your information will only be used to respond to your message.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}