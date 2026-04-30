import {
  Application,
  CandidateFormData,
  ApplicationStatus,
} from "@/types/candidate";

const BASE = "/api/candidates";

export class ApiSubmitError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiSubmitError";
    this.status = status;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export async function fetchApplications(): Promise<Application[]> {
  const res = await fetch(BASE, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch applications (${res.status})`);
  return res.json();
}

export async function submitApplication(
  payload: CandidateFormData,
): Promise<Application> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const message =
      typeof err.message === "string"
        ? err.message
        : `Submission failed (${res.status})`;
    throw new ApiSubmitError(message, res.status);
  }
  return res.json();
}

export async function updateApplicationStatus(
  id: string,
  status: ApplicationStatus,
): Promise<Application> {
  const q = new URLSearchParams({ id });
  const res = await fetch(`${BASE}?${q}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Update failed (${res.status})`);
  return res.json();
}

export async function deleteApplication(id: string): Promise<void> {
  const q = new URLSearchParams({ id });
  const res = await fetch(`${BASE}?${q}`, {
    method: "DELETE",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Delete failed (${res.status})`);
}
