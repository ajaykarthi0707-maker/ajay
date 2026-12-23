"use client";

import { catchError, type ErrorInfo } from "next/error";

// Shown in place of a section's content when its database query fails.
// The error itself is logged on the server; the visitor sees a short notice.
function SectionErrorFallback({ section }: { section: string }, { retry }: ErrorInfo) {
  return (
    <p role="alert">
      Couldn&apos;t load {section} right now.{" "}
      <button type="button" className="btn ghost" onClick={() => retry()}>
        Try again
      </button>
    </p>
  );
}

export default catchError(SectionErrorFallback);
