"use client";

import { FormEvent, useState } from "react";
import { Upload } from "@/components/icons";

type SubmissionState =
  | { status: "idle"; message: string }
  | { status: "loading"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const initialState: SubmissionState = {
  status: "idle",
  message: "",
};

export function QuoteForm() {
  const [state, setState] = useState<SubmissionState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      vehicle: String(formData.get("vehicle") ?? ""),
      service: String(formData.get("service") ?? ""),
      finish: String(formData.get("finish") ?? ""),
      timeline: String(formData.get("timeline") ?? ""),
      notes: String(formData.get("notes") ?? ""),
    };

    setState({ status: "loading", message: "Sending your quote request..." });

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setState({
        status: "success",
        message: data.message || "Quote request sent successfully.",
      });

      form.reset();
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error ? error.message : "Unable to submit your request.",
      });
    }
  }

  return (
    <div className="rounded-[32px] border border-white/10 bg-[#121316] p-6 sm:p-8">
      <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Name</span>
          <input name="name" className="input" placeholder="Your name" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Phone</span>
          <input name="phone" className="input" placeholder="(555) 123-4567" required />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Email</span>
          <input name="email" type="email" className="input" placeholder="you@example.com" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Vehicle</span>
          <input name="vehicle" className="input" placeholder="Year / Make / Model" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Service</span>
          <select name="service" className="input">
            <option value="Full color change">Full color change</option>
            <option value="Commercial wrap">Commercial wrap</option>
            <option value="Accent wrap">Accent wrap</option>
            <option value="PPF add-on">PPF add-on</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Preferred finish</span>
          <select name="finish" className="input">
            <option value="Gloss">Gloss</option>
            <option value="Satin">Satin</option>
            <option value="Matte">Matte</option>
            <option value="Metallic">Metallic</option>
            <option value="Color Shift">Color Shift</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Timeline</span>
          <select name="timeline" className="input">
            <option value="As soon as possible">As soon as possible</option>
            <option value="Within 2 weeks">Within 2 weeks</option>
            <option value="This month">This month</option>
            <option value="Just researching">Just researching</option>
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Project notes</span>
          <textarea
            name="notes"
            rows={5}
            className="input"
            placeholder="Tell us about the look you want, your vehicle condition, or your fleet size."
          />
        </label>

        <div className="md:col-span-2 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-zinc-200">
          <Upload className="h-4 w-4" />
          Upload vehicle photos after integrating your preferred file uploader.
        </div>

        <div className="md:col-span-2 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-zinc-400">
            Send a few photos for a faster estimate and more accurate finish recommendation.
          </p>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-lime/30 bg-brand-lime px-5 py-3 text-sm font-semibold text-black hover:-translate-y-0.5 hover:shadow-glow sm:w-auto disabled:cursor-not-allowed disabled:opacity-80"
            disabled={state.status === "loading"}
          >
            {state.status === "loading" ? "Sending..." : "Get My Quote"}
          </button>
        </div>

        {state.message ? (
          <div
            className={`md:col-span-2 rounded-2xl border px-4 py-3 text-sm ${
              state.status === "success"
                ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                : state.status === "error"
                  ? "border-red-400/20 bg-red-400/10 text-red-200"
                  : "border-white/10 bg-white/5 text-zinc-300"
            }`}
          >
            {state.message}
          </div>
        ) : null}
      </form>
    </div>
  );
}
