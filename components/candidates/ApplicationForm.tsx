"use client";

import { useState } from "react";
import FormField from "@/components/ui/FormField";
import FileUploadZone from "@/components/ui/FileUploadZone";
import StatusBanner from "@/components/ui/StatusBanner";
import {
  CandidateFormData,
  FormErrors,
  POSITIONS,
  LEVELS,
  SubmitState,
} from "@/types/candidate";
import { submitApplication, ApiSubmitError } from "@/lib/api";
import { toast } from "sonner";

const EMPTY_FORM: CandidateFormData = {
  fullName: "",
  email: "",
  phone: "",
  position: "",
  level: "",
  linkedin: "",
  coverLetter: "",
  fileName: "",
};

function validate(form: CandidateFormData): FormErrors {
  const errors: FormErrors = {};
  if (!form.fullName.trim()) errors.fullName = "Full name is required";
  else if (form.fullName.trim().length < 3)
    errors.fullName = "At least 3 characters";

  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address";

  if (!form.phone.trim()) errors.phone = "Phone number is required";
  else if (!/^\+?[\d\s\-(). ]{7,}$/.test(form.phone))
    errors.phone = "Enter a valid phone number";

  if (!form.position) errors.position = "Please select a position";
  if (!form.level) errors.level = "Please select an experience level";

  return errors;
}

function completionPercent(form: CandidateFormData): number {
  const fields: (keyof CandidateFormData)[] = [
    "fullName",
    "email",
    "phone",
    "position",
    "level",
    "fileName",
  ];
  const filled = fields.filter((f) => (form[f] as string).trim()).length;
  return Math.round((filled / fields.length) * 100);
}

interface ApplicationFormProps {
  onSubmitSuccess: () => void;
}

export default function ApplicationForm({
  onSubmitSuccess,
}: ApplicationFormProps) {
  const [form, setForm] = useState<CandidateFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitError, setSubmitError] = useState("");

  const pct = completionPercent(form);
  const coverTrim = form.coverLetter.trim();
  const coverLetterHint = coverTrim
    ? `${coverTrim.length} characters`
    : "Optional";

  function update(field: keyof CandidateFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field as keyof FormErrors];
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitState("loading");
    setSubmitError("");
    try {
      await submitApplication(form);
      toast.success("Application submitted successfully. We'll review it and follow up soon.");
      setSubmitState("success");
      setForm(EMPTY_FORM);
      setErrors({});
      onSubmitSuccess();
    } catch (err: unknown) {
      if (err instanceof ApiSubmitError && err.status === 409) {
        toast.error(err.message);
        setSubmitState("idle");
        return;
      }
      const msg = err instanceof Error ? err.message : "Unknown error";
      setSubmitState("error");
      setSubmitError(msg);
    }
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitState("idle");
    setSubmitError("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="card">
        {/* Progress bar */}
        <div className="mb-5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Form completion
            </span>
            <span className="text-xs font-semibold text-slate-700">{pct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand-600 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Status banners */}
        {submitState === "success" && (
          <div className="mb-5">
            <StatusBanner
              type="success"
              message="We'll review it and get back to you within 5 business days."
            />
          </div>
        )}
        {submitState === "error" && (
          <div className="mb-5">
            <StatusBanner type="error" message={submitError} />
          </div>
        )}

        {/* Form grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Full name" required error={errors.fullName}>
            <input
              className={`input-base ${errors.fullName ? "input-error" : ""}`}
              type="text"
              placeholder="Jane Adeyemi"
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
            />
          </FormField>

          <FormField label="Email address" required error={errors.email}>
            <input
              className={`input-base ${errors.email ? "input-error" : ""}`}
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </FormField>

          <FormField label="Phone number" required error={errors.phone}>
            <input
              className={`input-base ${errors.phone ? "input-error" : ""}`}
              type="tel"
              placeholder="+234 801 234 5678"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </FormField>

          <FormField label="LinkedIn URL" hint="Optional">
            <input
              className="input-base"
              type="url"
              placeholder="linkedin.com/in/jane"
              value={form.linkedin}
              onChange={(e) => update("linkedin", e.target.value)}
            />
          </FormField>

          <FormField
            label="Position applied for"
            required
            error={errors.position}
          >
            <select
              className={`input-base ${errors.position ? "input-error" : ""}`}
              value={form.position}
              onChange={(e) => update("position", e.target.value)}
            >
              <option value="">Select a role...</option>
              {POSITIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Experience level" required error={errors.level}>
            <select
              className={`input-base ${errors.level ? "input-error" : ""}`}
              value={form.level}
              onChange={(e) => update("level", e.target.value)}
            >
              <option value="">Select level...</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        {/* Cover letter */}
        <div className="mt-4">
          <FormField
            label="Cover letter"
            hint={coverLetterHint}
            error={errors.coverLetter}
          >
            <textarea
              className={`input-base min-h-[100px] resize-y leading-relaxed ${
                errors.coverLetter ? "input-error" : ""
              }`}
              placeholder="Tell us why you're a great fit for this role..."
              value={form.coverLetter}
              onChange={(e) => update("coverLetter", e.target.value)}
            />
          </FormField>
        </div>

        {/* File upload */}
        <div className="mt-4">
          <label className="label-base">Resume</label>
          <FileUploadZone
            fileName={form.fileName}
            onChange={(name) => update("fileName", name)}
          />
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary"
            disabled={submitState === "loading"}
          >
            Reset
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={submitState === "loading"}
          >
            {submitState === "loading" ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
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
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                Submitting...
              </>
            ) : (
              "Submit application"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
