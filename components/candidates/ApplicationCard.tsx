"use client";

import { Application, ApplicationStatus, STATUS_OPTIONS } from "@/types/candidate";

interface ApplicationCardProps {
  application: Application;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
  onDelete: (id: string) => void;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(" ")
    .map((p) => p[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase() || "?";
}

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  "Under Review":        "bg-amber-50 text-amber-700 border-amber-200",
  Shortlisted:           "bg-blue-50 text-blue-700 border-blue-200",
  "Interview Scheduled": "bg-purple-50 text-purple-700 border-purple-200",
  Rejected:              "bg-red-50 text-red-600 border-red-200",
  "Offer Extended":      "bg-green-50 text-green-700 border-green-200",
};

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
  "bg-green-100 text-green-700",
  "bg-rose-100 text-rose-700",
];

export default function ApplicationCard({
  application,
  onStatusChange,
  onDelete,
}: ApplicationCardProps) {
  const colorIdx =
    application.fullName.charCodeAt(0) % AVATAR_COLORS.length;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-sm">
      {/* Avatar */}
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${AVATAR_COLORS[colorIdx]}`}
      >
        {getInitials(application.fullName)}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">
          {application.fullName}
        </p>
        <p className="truncate text-xs text-slate-400">
          {application.position} &middot; {application.level.split(" ")[0]} &middot; {application.appliedAt}
        </p>
      </div>

      {/* Status badge */}
      <span
        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
          STATUS_STYLES[application.status]
        }`}
      >
        {application.status}
      </span>

      {/* Status change select */}
      <select
        value={application.status}
        onChange={(e) =>
          onStatusChange(application.id, e.target.value as ApplicationStatus)
        }
        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-700 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-400/10"
      >
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      {/* Delete */}
      <button
        onClick={() => onDelete(application.id)}
        className="btn-danger shrink-0"
        aria-label="Remove application"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        Remove
      </button>
    </div>
  );
}
