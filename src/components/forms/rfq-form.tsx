"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, FileText, Loader2 } from "lucide-react";
import {
  rfqBudgetOptions,
  rfqReferralOptions,
  rfqServiceOptions,
  rfqTimelineOptions,
  siteConfig,
} from "@/lib/site-config";

type RfqFormData = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  projectTitle: string;
  projectDetails: string;
  problemStatement: string;
  timeline: string;
  budget: string;
  referralSource: string;
  attachments: FileList | null;
};

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; reference: string; emailPending: boolean }
  | { status: "error"; message: string };

const fieldClassName =
  "min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500";

export function RfqForm({ defaultService }: { defaultService?: string }) {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RfqFormData>({
    defaultValues: {
      service: defaultService ?? "",
      timeline: "",
      budget: "",
      referralSource: "",
    },
  });

  const onSubmit = async (data: RfqFormData) => {
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName,
          companyName: data.companyName || null,
          email: data.email,
          phone: data.phone || null,
          country: data.country || null,
          service: data.service,
          projectTitle: data.projectTitle || null,
          projectDetails: data.projectDetails,
          problemStatement: data.problemStatement || null,
          timeline: data.timeline || null,
          budget: data.budget || null,
          referralSource: data.referralSource || null,
          // Honeypot field: hidden from people, filled by bots.
          honeypot: (data as Record<string, unknown>).websiteUrl ?? "",
        }),
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok === true && result?.reference) {
        setSubmitState({
          status: "success",
          reference: result.reference,
          emailPending: result.emailConfigured === false,
        });
        reset();
        return;
      }

      setSubmitState({
        status: "error",
        message:
          typeof result?.error === "string"
            ? result.error
            : "We could not submit your request. Please try again or email us directly.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "We could not reach the submission service. Please try again or email us directly.",
      });
    }
  };

  if (submitState.status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
        <CheckCircle2 aria-hidden="true" size={40} className="text-emerald-600" />
        <h2 className="mt-4 text-xl font-semibold text-emerald-950">Quote request received</h2>
        <p className="mt-3 text-sm leading-6 text-emerald-900">
          Thank you for considering SraSphere! Your project inquiry has been received. Our team will review
          your requirements and get back to you shortly.
        </p>
        <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-4">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            <FileText aria-hidden="true" size={14} /> Your reference number
          </p>
          <p className="mt-2 text-lg font-semibold tracking-wide text-slate-900">{submitState.reference}</p>
          <p className="mt-2 text-xs leading-5 text-slate-600">
            Please keep this reference — it helps us find your request quickly in any follow-up.
          </p>
        </div>
        {submitState.emailPending && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
            Your request has been saved securely. Email notifications are not configured yet, so if you
            would like a faster reply, please also email {siteConfig.links.email} with your reference number.
          </p>
        )}
        <a
          href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent(
            `Quote request ${submitState.reference}`,
          )}`}
          className="mt-6 inline-flex min-h-11 items-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Email us about this request
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Full name *" error={errors.fullName?.message}>
            <input
              id="fullName"
              autoComplete="name"
              placeholder="Your full name"
              className={fieldClassName}
              {...register("fullName", {
                required: "Please enter your name.",
                minLength: { value: 2, message: "Please enter your full name." },
                maxLength: { value: 120, message: "Name is too long." },
              })}
            />
          </FormField>
          <FormField label="Business / company name" error={errors.companyName?.message}>
            <input
              id="companyName"
              autoComplete="organization"
              placeholder="Your company or business"
              className={fieldClassName}
              {...register("companyName", { maxLength: { value: 200, message: "Company name is too long." } })}
            />
          </FormField>
          <FormField label="Work email *" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              className={fieldClassName}
              {...register("email", {
                required: "Please enter your email.",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Please enter a valid email address." },
              })}
            />
          </FormField>
          <FormField label="Phone / WhatsApp" error={errors.phone?.message}>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g. +44 7000 000000"
              className={fieldClassName}
              {...register("phone", {
                minLength: { value: 5, message: "Phone number looks too short." },
                maxLength: { value: 30, message: "Phone number looks too long." },
              })}
            />
          </FormField>
          <FormField label="Country" error={errors.country?.message}>
            <input
              id="country"
              autoComplete="country-name"
              placeholder="Your country"
              className={fieldClassName}
              {...register("country", { maxLength: { value: 100, message: "Country name is too long." } })}
            />
          </FormField>
          <FormField label="Service *" error={errors.service?.message}>
            <select
              id="service"
              className={fieldClassName}
              {...register("service", { required: "Please select a service." })}
            >
              <option value="" disabled>
                Select a service
              </option>
              {rfqServiceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </FormField>
          <FormField label="Project title" error={errors.projectTitle?.message}>
            <input
              id="projectTitle"
              placeholder="e.g. Inventory management system"
              className={fieldClassName}
              {...register("projectTitle", {
                minLength: { value: 3, message: "Title is too short." },
                maxLength: { value: 150, message: "Title is too long." },
              })}
            />
          </FormField>
          <FormField label="Timeline" error={errors.timeline?.message}>
            <select id="timeline" className={fieldClassName} {...register("timeline")}>
              <option value="">Prefer not to say</option>
              {rfqTimelineOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Budget" error={errors.budget?.message}>
            <select id="budget" className={fieldClassName} {...register("budget")}>
              <option value="">Prefer not to say</option>
              {rfqBudgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="How did you hear about us?" error={errors.referralSource?.message}>
            <select id="referralSource" className={fieldClassName} {...register("referralSource")}>
              <option value="">Prefer not to say</option>
              {rfqReferralOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField label="Project details *" error={errors.projectDetails?.message}>
          <textarea
            id="projectDetails"
            rows={6}
            placeholder="What are you trying to build or improve? What would success look like?"
            className={`${fieldClassName} resize-y`}
            {...register("projectDetails", {
              required: "Please tell us about your project.",
              minLength: { value: 20, message: "Please add a little more detail (at least 20 characters)." },
              maxLength: { value: 5000, message: "Please keep project details under 5,000 characters." },
            })}
          />
        </FormField>

        <FormField label="What problem are you trying to solve?" error={errors.problemStatement?.message}>
          <textarea
            id="problemStatement"
            rows={3}
            placeholder="The core problem this project should solve for your business."
            className={`${fieldClassName} resize-y`}
            {...register("problemStatement", {
              maxLength: { value: 2000, message: "Please keep this under 2,000 characters." },
            })}
          />
        </FormField>

        {/* Honeypot: hidden from real users, tempting for bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="websiteUrl">Website URL</label>
          <input id="websiteUrl" type="text" tabIndex={-1} autoComplete="off" {...register("websiteUrl")} />
        </div>

        <p className="text-xs leading-5 text-slate-500">
          Attachments can be added after we reply to your request by email.
        </p>

        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" size={16} className="animate-spin" /> Submitting request…
            </>
          ) : (
            "Submit quote request"
          )}
        </button>

        {submitState.status === "error" && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800"
          >
            {submitState.message}{" "}
            <a
              className="font-semibold underline underline-offset-2"
              href={`mailto:${siteConfig.links.email}`}
            >
              Email {siteConfig.links.email}
            </a>
          </p>
        )}

        <p className="text-xs leading-5 text-slate-500">
          Your request is submitted to SraSphere for follow-up. Please don&apos;t include sensitive personal
          information. See our{" "}
          <a href="/legal/privacy-policy" className="font-medium text-blue-700 underline underline-offset-2">
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </div>
  );
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactElement<{ id: string }>;
}) {
  const id = children.props.id;

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-800" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
