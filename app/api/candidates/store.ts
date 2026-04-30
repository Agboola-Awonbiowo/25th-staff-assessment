import type { Application } from "@/types/candidate";

/** Single in-memory store shared by `route.ts` and `[id]/route.ts`. */
export const candidatesStore: Application[] = [];
