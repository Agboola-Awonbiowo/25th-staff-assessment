export type SubmitState = "idle" | "loading" | "success" | "error";

export type ApplicationStatus =
  | "Under Review"
  | "Shortlisted"
  | "Interview Scheduled"
  | "Rejected"
  | "Offer Extended";

export type ExperienceLevel =
  | "Junior (0–2 yrs)"
  | "Mid-level (2–5 yrs)"
  | "Senior (5–8 yrs)"
  | "Staff / Lead (8+ yrs)";

export interface CandidateFormData {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  level: ExperienceLevel | "";
  linkedin: string;
  coverLetter: string;
  fileName: string;
}

export interface Application extends CandidateFormData {
  id: string;
  status: ApplicationStatus;
  appliedAt: string;
}

export interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  position?: string;
  level?: string;
  coverLetter?: string;
}

export const POSITIONS = [
  "Frontend Developer",
  "Backend Engineer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Product Manager",
  "DevOps Engineer",
  "Data Scientist",
] as const;

export const LEVELS: ExperienceLevel[] = [
  "Junior (0–2 yrs)",
  "Mid-level (2–5 yrs)",
  "Senior (5–8 yrs)",
  "Staff / Lead (8+ yrs)",
];

export const STATUS_OPTIONS: ApplicationStatus[] = [
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Rejected",
  "Offer Extended",
];
