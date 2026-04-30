"use client";

import { useCallback, useEffect, useState } from "react";
import ApplicationCard from "./ApplicationCard";
import EmptyState from "@/components/ui/EmptyState";
import { ListSkeleton } from "@/components/ui/LoadingSkeletons";
import { Application, ApplicationStatus } from "@/types/candidate";
import {
  fetchApplications,
  updateApplicationStatus,
  deleteApplication,
} from "@/lib/api";

interface ApplicationListProps {
  onGoToForm: () => void;
  refreshTrigger: number;
}

/** One row per id so React keys stay unique and delete only affects one card. */
function dedupeApplicationsById(apps: Application[]): Application[] {
  const seen = new Set<string>();
  const out: Application[] = [];
  for (const app of apps) {
    const id = String(app.id ?? "").trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push(app);
  }
  return out;
}

export default function ApplicationList({
  onGoToForm,
  refreshTrigger,
}: ApplicationListProps) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setFetchError("");
    try {
      const data = await fetchApplications();
      setApplications(dedupeApplicationsById(data));
    } catch (err: unknown) {
      setFetchError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshTrigger]);

  async function handleStatusChange(id: string, status: ApplicationStatus) {
    try {
      const updated = await updateApplicationStatus(id, status);
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? updated : a))
      );
    } catch {
      // optimistic fallback — revert isn't strictly needed for demo
    }
  }

  async function handleDelete(id: string) {
    const targetId = String(id).trim();
    try {
      await deleteApplication(targetId);
      setApplications((prev) => {
        const i = prev.findIndex((a) => String(a.id) === targetId);
        if (i === -1) return prev;
        return [...prev.slice(0, i), ...prev.slice(i + 1)];
      });
    } catch {
      load();
    }
  }

  const total = applications.length;
  const underReview = applications.filter((a) => a.status === "Under Review").length;
  const shortlisted = applications.filter(
    (a) => a.status === "Shortlisted" || a.status === "Offer Extended"
  ).length;

  return (
    <div>
      {/* Stats */}
      <div className="mb-5 grid grid-cols-3 gap-3">
        {[
          { label: "Total", value: total },
          { label: "Under review", value: underReview },
          { label: "Shortlisted", value: shortlisted },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-slate-50 p-4">
            <p className="text-2xl font-semibold text-slate-900">{s.value}</p>
            <p className="mt-0.5 text-xs text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* List */}
      {fetchError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {fetchError} —{" "}
          <button onClick={load} className="underline hover:opacity-70">
            Try again
          </button>
        </div>
      ) : loading ? (
        <ListSkeleton />
      ) : applications.length === 0 ? (
        <EmptyState onActionClick={onGoToForm} />
      ) : (
        <div className="space-y-2.5">
          {applications.map((app) => (
            <ApplicationCard
              key={app.id}
              application={app}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
