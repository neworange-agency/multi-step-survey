"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "multi-step-survey-data";

export default function ResultPage() {
  const [data, setData] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setData(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(null);
  };

  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-8 w-8 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-zinc-900">
            Bedankt voor uw aanvraag!
          </h1>
          <p className="mt-2 text-zinc-600">
            Wij nemen zo snel mogelijk contact met u op.
          </p>
        </div>

        {data && (
          <div className="mt-8 rounded-lg bg-zinc-50 p-4">
            <h2 className="text-sm font-medium text-zinc-700">
              Uw ingevulde gegevens:
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              {Object.entries(data).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-4">
                  <dt className="font-medium text-zinc-500">{key}</dt>
                  <dd className="text-right text-zinc-900">
                    {Array.isArray(value) ? value.join(", ") : String(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            onClick={handleReset}
            className="text-sm text-zinc-500 underline hover:text-zinc-700"
          >
            Gegevens wissen
          </button>
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Terug naar home
          </Link>
        </div>
      </div>
    </div>
  );
}
