"use client";

import { useState } from "react";
import ApplicationForm from "./ApplicationForm";
import ApplicationList from "./ApplicationList";

type Tab = "form" | "list";

export default function CandidateApplicationPage() {
  const [tab, setTab] = useState<Tab>("form");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  function handleSubmitSuccess() {
    setRefreshTrigger((n) => n + 1);
    setTimeout(() => setTab("list"), 1200);
  }

  return (
    <div>
      {/* Tab nav */}
      <div className="mb-6 flex gap-1 rounded-xl border border-slate-200 bg-white p-1 w-fit shadow-sm">
        {(["form", "list"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-5 py-2 text-sm font-medium transition-all duration-150 ${
              tab === t
                ? "bg-brand-600 text-white shadow-sm"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {t === "form" ? "Application form" : "Applications"}
          </button>
        ))}
      </div>

      {/* Content */}
      {tab === "form" ? (
        <ApplicationForm onSubmitSuccess={handleSubmitSuccess} />
      ) : (
        <ApplicationList
          onGoToForm={() => setTab("form")}
          refreshTrigger={refreshTrigger}
        />
      )}
    </div>
  );
}
