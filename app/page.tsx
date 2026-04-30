import CandidateApplicationPage from "@/components/candidates/CandidateApplicationPage";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                T
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Talent Acquisition Platform
                </p>
                <p className="text-xs text-slate-400">
                  Hiring &amp; candidate management
                </p>
              </div>
            </div>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
              Hiring Portal
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Candidate Applications
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Submit new applications and track all candidates in one place.
          </p>
        </div>
        <CandidateApplicationPage />
      </div>
    </main>
  );
}
