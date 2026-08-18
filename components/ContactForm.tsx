"use client";

import { useState, type FormEvent } from "react";

const whoIAmOptions = ["Customer", "Retailer", "Distributor", "Detailing Studio"];

const countries = [
  "India",
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia",
  "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados",
  "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina",
  "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia",
  "Cameroon", "Canada", "Chad", "Chile", "China", "Colombia", "Costa Rica", "Croatia",
  "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominican Republic",
  "Ecuador", "Egypt", "El Salvador", "Estonia", "Ethiopia", "Fiji", "Finland", "France",
  "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Guatemala", "Guinea",
  "Guyana", "Haiti", "Honduras", "Hong Kong", "Hungary", "Iceland", "Indonesia", "Iran",
  "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan",
  "Kenya", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia",
  "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia",
  "Maldives", "Mali", "Malta", "Mauritania", "Mauritius", "Mexico", "Moldova", "Monaco",
  "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nepal",
  "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea",
  "North Macedonia", "Norway", "Oman", "Pakistan", "Panama", "Papua New Guinea",
  "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia",
  "Rwanda", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone",
  "Singapore", "Slovakia", "Slovenia", "Somalia", "South Africa", "South Korea",
  "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland",
  "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Trinidad and Tobago",
  "Tunisia", "Turkey", "Turkmenistan", "Uganda", "Ukraine",
  "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
  "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe",
].sort((a, b) => (a === "India" ? -1 : b === "India" ? 1 : a.localeCompare(b)));

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
  "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh",
  "Lakshadweep", "Puducherry",
];

type FormValues = {
  fullName: string;
  mobile: string;
  email: string;
  whoIAm: string;
  country: string;
  state: string;
  city: string;
  message: string;
};

const initialValues: FormValues = {
  fullName: "",
  mobile: "",
  email: "",
  whoIAm: "",
  country: "India",
  state: "",
  city: "",
  message: "",
};

type Status = "idle" | "loading" | "success" | "error";

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-fog transition-colors duration-200 ease-[var(--ease-lux)] focus:border-heat/60 focus:outline-none focus:ring-2 focus:ring-heat/40 sm:text-base";

const labelClass = "mb-2 block text-sm font-semibold text-silver-soft";

const errorClass = "mt-1.5 text-sm text-heat";

function Field({
  label,
  htmlFor,
  className = "",
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  className?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const validate = (): Partial<Record<keyof FormValues, string>> => {
    const next: Partial<Record<keyof FormValues, string>> = {};

    if (!values.fullName.trim()) next.fullName = "Please enter your full name.";

    if (!values.mobile.trim()) next.mobile = "Please enter your mobile number.";
    else if (!/^[+]?[\d\s-]{7,15}$/.test(values.mobile.trim()))
      next.mobile = "Please enter a valid mobile number.";

    if (!values.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Please enter a valid email address.";

    if (!values.whoIAm) next.whoIAm = "Please select who you are.";
    if (!values.country) next.country = "Please select a country.";
    if (!values.state.trim()) next.state = "Please select or enter a state.";
    if (!values.city.trim()) next.city = "Please enter your city.";
    if (!values.message.trim()) next.message = "Please tell us what's on your mind.";

    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="reveal-fade-up mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" htmlFor="fullName" className="sm:col-span-2" error={errors.fullName}>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={fieldClass}
            placeholder="Enter your full name"
          />
        </Field>

        <Field label="Mobile Number" htmlFor="mobile" error={errors.mobile}>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            value={values.mobile}
            onChange={(e) => update("mobile", e.target.value)}
            aria-invalid={!!errors.mobile}
            aria-describedby={errors.mobile ? "mobile-error" : undefined}
            className={fieldClass}
            placeholder="+91 98xxxxxxxx"
          />
        </Field>

        <Field label="Email Address" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
            placeholder="you@example.com"
          />
        </Field>

        <Field label="Who I Am" htmlFor="whoIAm" error={errors.whoIAm}>
          <select
            id="whoIAm"
            name="whoIAm"
            value={values.whoIAm}
            onChange={(e) => update("whoIAm", e.target.value)}
            aria-invalid={!!errors.whoIAm}
            aria-describedby={errors.whoIAm ? "whoIAm-error" : undefined}
            className={fieldClass}
          >
            <option value="" disabled>
              Select an option
            </option>
            {whoIAmOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Country" htmlFor="country" error={errors.country}>
          <select
            id="country"
            name="country"
            value={values.country}
            onChange={(e) => update("country", e.target.value)}
            aria-invalid={!!errors.country}
            aria-describedby={errors.country ? "country-error" : undefined}
            className={fieldClass}
          >
            {countries.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="State" htmlFor="state" error={errors.state}>
          {values.country === "India" ? (
            <select
              id="state"
              name="state"
              value={values.state}
              onChange={(e) => update("state", e.target.value)}
              aria-invalid={!!errors.state}
              aria-describedby={errors.state ? "state-error" : undefined}
              className={fieldClass}
            >
              <option value="" disabled>
                Select a state
              </option>
              {indianStates.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="state"
              name="state"
              type="text"
              autoComplete="address-level1"
              value={values.state}
              onChange={(e) => update("state", e.target.value)}
              aria-invalid={!!errors.state}
              aria-describedby={errors.state ? "state-error" : undefined}
              className={fieldClass}
              placeholder="Enter your state or province"
            />
          )}
        </Field>

        <Field label="City" htmlFor="city" error={errors.city}>
          <input
            id="city"
            name="city"
            type="text"
            autoComplete="address-level2"
            value={values.city}
            onChange={(e) => update("city", e.target.value)}
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? "city-error" : undefined}
            className={fieldClass}
            placeholder="Enter your city"
          />
        </Field>

        <Field
          label="Tell Us What's on Your Mind"
          htmlFor="message"
          className="sm:col-span-2"
          error={errors.message}
        >
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${fieldClass} resize-y`}
            placeholder="Tell us about your vehicle, requirements or questions"
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-heat px-8 py-3.5 font-display text-base font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-[#ff8f42] hover:shadow-xl hover:shadow-heat/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-heat/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {status === "loading" ? (
            <>
              <svg
                className="h-4 w-4 animate-spin text-black"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-90"
                  fill="currentColor"
                  d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z"
                />
              </svg>
              Sending&hellip;
            </>
          ) : (
            <>
              Send Message
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 ease-[var(--ease-lux)] group-hover:translate-x-1"
              >
                <path
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14M13 6l6 6-6 6"
                />
              </svg>
            </>
          )}
        </button>

        <div aria-live="polite" className="min-h-[1.5rem] text-sm">
          {status === "success" && (
            <p className="flex items-center gap-2 font-medium text-kool">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
                <path
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 12.5l2.7 2.7L16.5 9"
                />
              </svg>
              Thanks — your message has been sent. Our team will get back to you shortly.
            </p>
          )}
          {status === "error" && Object.keys(errors).length === 0 && (
            <p className="flex items-center gap-2 font-medium text-heat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
                <path stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M12 8v5" />
                <circle cx="12" cy="16.2" r="1.1" fill="currentColor" />
              </svg>
              Something went wrong. Please try again or call us directly.
            </p>
          )}
          {status === "error" && Object.keys(errors).length > 0 && (
            <p className="flex items-center gap-2 font-medium text-heat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
                <path stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M12 8v5" />
                <circle cx="12" cy="16.2" r="1.1" fill="currentColor" />
              </svg>
              Please fix the highlighted fields and try again.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
