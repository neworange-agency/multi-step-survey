"use client";

export default function SurveyError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center">
      <h2 className="text-lg font-semibold text-zinc-900">
        Er ging iets mis
      </h2>
      <p className="text-sm text-zinc-600">
        Er is een fout opgetreden bij het laden van deze stap.
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        Probeer opnieuw
      </button>
    </div>
  );
}
