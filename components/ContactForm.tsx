"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle } from "lucide-react";
import { services } from "@/lib/data";

interface FormData {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Log to console — replace with backend/email integration as needed
    console.log("NexGen inquiry submitted:", data);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 600));

    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <CheckCircle size={56} style={{ color: "#A8C800" }} />
        <h3 className="text-2xl font-bold" style={{ color: "#0D1B4B" }}>
          Message Sent!
        </h3>
        <p className="text-gray-600 max-w-sm">
          Thank you! We&apos;ll be in touch within{" "}
          <span className="font-semibold">2 business days</span>.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm underline text-gray-500 hover:text-gray-800"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#A8C800] focus:border-transparent transition-all";
  const errorClass = "text-red-500 text-xs mt-1";
  const labelClass = "block text-sm font-semibold mb-1.5 text-gray-700";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className={labelClass}>
          Full Name <span className="text-red-400">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          placeholder="Your full name"
          className={inputClass}
          {...register("fullName", { required: "Full name is required" })}
        />
        {errors.fullName && (
          <p className={errorClass}>{errors.fullName.message}</p>
        )}
      </div>

      {/* Organisation */}
      <div>
        <label htmlFor="organization" className={labelClass}>
          Organisation / Company
        </label>
        <input
          id="organization"
          type="text"
          placeholder="Your organisation"
          className={inputClass}
          {...register("organization")}
        />
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className={inputClass}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <p className={errorClass}>{errors.email.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+254 ..."
            className={inputClass}
            {...register("phone")}
          />
        </div>
      </div>

      {/* Service of Interest */}
      <div>
        <label htmlFor="service" className={labelClass}>
          Service of Interest
        </label>
        <select
          id="service"
          className={inputClass}
          {...register("service")}
          defaultValue=""
        >
          <option value="" disabled>
            Select a service…
          </option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      {/* Project Location */}
      <div>
        <label htmlFor="location" className={labelClass}>
          Project Location / Country
        </label>
        <input
          id="location"
          type="text"
          placeholder="e.g. Nairobi, Kenya"
          className={inputClass}
          {...register("location")}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          Message / Project Brief <span className="text-red-400">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us about your project or enquiry…"
          className={`${inputClass} resize-none`}
          {...register("message", { required: "Please provide a message" })}
        />
        {errors.message && (
          <p className={errorClass}>{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full
          font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:shadow-lg
          disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
      >
        {isSubmitting ? (
          "Sending…"
        ) : (
          <>
            Send Inquiry
            <Send size={15} />
          </>
        )}
      </button>
    </form>
  );
}
