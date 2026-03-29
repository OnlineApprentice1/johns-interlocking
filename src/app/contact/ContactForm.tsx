"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl p-8 text-center"
        style={{ backgroundColor: "var(--clr-surface-2)" }}
      >
        <p className="type-section mb-2" style={{ color: "var(--clr-text-primary)" }}>
          Message received.
        </p>
        <p className="type-body" style={{ color: "var(--clr-text-secondary)" }}>
          We'll be in touch within one business day to arrange your on-site estimate.
        </p>
      </div>
    );
  }

  return (
    <Reveal animation="fade-up">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="type-small mb-1.5 block"
              style={{ color: "var(--clr-text-secondary)" }}
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Jane Smith"
              className="w-full rounded-xl border px-4 py-3 type-body"
              style={{
                borderColor: "var(--clr-surface-3)",
                backgroundColor: "var(--clr-surface-1)",
                color: "var(--clr-text-primary)",
                outline: "none",
              }}
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="type-small mb-1.5 block"
              style={{ color: "var(--clr-text-secondary)" }}
            >
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="(905) 555-0000"
              className="w-full rounded-xl border px-4 py-3 type-body"
              style={{
                borderColor: "var(--clr-surface-3)",
                backgroundColor: "var(--clr-surface-1)",
                color: "var(--clr-text-primary)",
                outline: "none",
              }}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="type-small mb-1.5 block"
            style={{ color: "var(--clr-text-secondary)" }}
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@example.com"
            className="w-full rounded-xl border px-4 py-3 type-body"
            style={{
              borderColor: "var(--clr-surface-3)",
              backgroundColor: "var(--clr-surface-1)",
              color: "var(--clr-text-primary)",
              outline: "none",
            }}
          />
        </div>

        <div>
          <label
            htmlFor="project"
            className="type-small mb-1.5 block"
            style={{ color: "var(--clr-text-secondary)" }}
          >
            Project Type
          </label>
          <select
            id="project"
            name="project"
            className="w-full rounded-xl border px-4 py-3 type-body"
            style={{
              borderColor: "var(--clr-surface-3)",
              backgroundColor: "var(--clr-surface-1)",
              color: "var(--clr-text-primary)",
              outline: "none",
            }}
          >
            <option value="">Select a project type</option>
            <option value="driveway">Driveway</option>
            <option value="patio">Patio</option>
            <option value="walkway">Walkway</option>
            <option value="retaining-wall">Retaining Wall</option>
            <option value="steps">Steps</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="type-small mb-1.5 block"
            style={{ color: "var(--clr-text-secondary)" }}
          >
            Tell us about your project
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Roughly how large is the area? Any specific concerns (drainage, grade, existing material)?"
            className="w-full rounded-xl border px-4 py-3 type-body"
            style={{
              borderColor: "var(--clr-surface-3)",
              backgroundColor: "var(--clr-surface-1)",
              color: "var(--clr-text-primary)",
              outline: "none",
              resize: "vertical",
            }}
          />
        </div>

        <button type="submit" className="btn-profile w-full py-4">
          Request your free estimate
        </button>
      </form>
    </Reveal>
  );
}
