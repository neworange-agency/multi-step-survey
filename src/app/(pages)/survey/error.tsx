"use client";

import { content } from "@/content";

export default function SurveyError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center">
      <h2 className="text-lg font-semibold text-zinc-900">
        {content.error.title}
      </h2>
      <p className="text-sm text-zinc-600">{content.error.description}</p>
      <button
        onClick={reset}
        className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        {content.error.cta}
      </button>
    </div>
  );
}
