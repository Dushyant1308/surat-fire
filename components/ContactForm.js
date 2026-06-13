"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <h3 className="text-lg font-semibold text-green-800">
          Inquiry Submitted
        </h3>
        <p className="mt-2 text-green-700">
          Thank you for reaching out. Our team will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FloatingInput
        id="name"
        label="Full Name / Company Name"
        type="text"
        required
      />
      <FloatingInput
        id="email"
        label="Professional Email"
        type="email"
        required
      />
      <FloatingSelect
        id="projectType"
        label="Project Type"
        options={[
          "Residential",
          "Commercial",
          "Industrial",
          "Institutional",
        ]}
        required
      />
      <FloatingSelect
        id="developmentStage"
        label="Development Stage"
        options={[
          "Blueprinting",
          "Mid-Construction",
          "Final Audit",
          "Renewal",
        ]}
        required
      />
      <FloatingInput
        id="location"
        label="Project Location"
        type="text"
        required
      />
      <button
        type="submit"
        className="w-full rounded bg-agnix-cta px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
      >
        Submit Inquiry
      </button>
    </form>
  );
}

function FloatingInput({ id, label, type, required }) {
  return (
    <div className="relative">
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder=" "
        className="peer w-full rounded-lg border border-gray-300 bg-white px-4 pb-2 pt-6 text-agnix-charcoal outline-none transition-colors focus:border-agnix-primary"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-4 origin-left text-sm text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-agnix-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

function FloatingSelect({ id, label, options, required }) {
  return (
    <motionBarInnerSelect
      id={id}
      label={label}
      options={options}
      required={required}
    />
  );
}

function motionBarInnerSelect({ id, label, options, required }) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        required={required}
        defaultValue=""
        className="peer w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 pb-2 pt-6 text-agnix-charcoal outline-none transition-colors focus:border-agnix-primary"
      >
        <option value="" disabled hidden />
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-xs text-agnix-primary"
      >
        {label}
      </label>
    </div>
  );
}
