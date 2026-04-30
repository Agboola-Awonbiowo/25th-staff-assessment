import { NextRequest, NextResponse } from "next/server";
import {
  Application,
  ApplicationStatus,
  CandidateFormData,
} from "@/types/candidate";
import { candidatesStore as store } from "./store";

function idFromRequest(req: NextRequest): string | null {
  const raw = req.nextUrl.searchParams.get("id");
  if (raw == null || raw.trim() === "") return null;
  return raw.trim();
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** One active application per email — same person cannot re-submit for another role with the same address. */
function emailAlreadySubmitted(body: CandidateFormData): boolean {
  const email = normalizeEmail(body.email);
  return store.some((app) => normalizeEmail(app.email) === email);
}

export async function GET() {
  const seen = new Set<string>();
  const unique = store.filter((app) => {
    if (seen.has(app.id)) return false;
    seen.add(app.id);
    return true;
  });
  return NextResponse.json(unique);
}

export async function POST(req: NextRequest) {
  try {
    const body: CandidateFormData = await req.json();

    // Basic server-side validation
    if (!body.fullName?.trim()) {
      return NextResponse.json(
        { message: "Full name is required" },
        { status: 422 },
      );
    }
    if (!body.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json(
        { message: "Valid email is required" },
        { status: 422 },
      );
    }
    if (!body.position?.trim()) {
      return NextResponse.json(
        { message: "Position is required" },
        { status: 422 },
      );
    }

    if (emailAlreadySubmitted(body)) {
      return NextResponse.json(
        {
          message:
            "This email already has an application on file. Use a different email to apply for another role, or contact recruiting if you need to update an existing application.",
        },
        { status: 409 },
      );
    }

    const application: Application = {
      ...body,
      id: crypto.randomUUID(),
      status: "Under Review",
      appliedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    store.unshift(application);
    return NextResponse.json(application, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 },
    );
  }
}

/** PATCH /api/candidates?id=… */
export async function PATCH(req: NextRequest) {
  const targetId = idFromRequest(req);
  if (!targetId) {
    return NextResponse.json({ message: "Missing id" }, { status: 400 });
  }
  let body: { status?: ApplicationStatus };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }
  if (!body.status) {
    return NextResponse.json({ message: "status is required" }, { status: 422 });
  }
  const app = store.find((a) => a.id === targetId);
  if (!app) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }
  app.status = body.status;
  return NextResponse.json(app);
}

/** DELETE /api/candidates?id=… */
export async function DELETE(req: NextRequest) {
  const targetId = idFromRequest(req);
  if (!targetId) {
    return NextResponse.json({ message: "Missing id" }, { status: 400 });
  }
  let removed = 0;
  for (let i = store.length - 1; i >= 0; i--) {
    if (store[i].id === targetId) {
      store.splice(i, 1);
      removed += 1;
    }
  }
  if (removed === 0) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
