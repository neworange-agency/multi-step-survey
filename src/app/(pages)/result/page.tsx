"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { Accordion } from "@base-ui/react/accordion";
import { generateInsight, generateActionPlan, generateTips } from "./content";

const STORAGE_KEY = "multi-step-survey-data";

function loadData(): Record<string, unknown> | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function ResultList({
  items,
  numbered,
}: {
  items: string[];
  numbered?: boolean;
}) {
  return (
    <ul className="space-y-3 text-sm leading-relaxed text-zinc-700">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className={`shrink-0 ${numbered ? "mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700" : "text-blue-500"}`}>
            {numbered ? i + 1 : "•"}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ChevronIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      {...props}
      style={{ display: "block", ...props.style }}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function ResultPage() {
  const [data, setData] = useState(loadData);

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(null);
  };

  const insight = data ? generateInsight(data) : "";
  const actions = data ? generateActionPlan(data) : [];
  const tips = data ? generateTips(data) : [];

  const sections = [
    {
      title: "Klaar voor de toekomst?",
      content: <p className="text-sm leading-relaxed text-zinc-700">{insight}</p>,
    },
    {
      title: "Begin vandaag!",
      content: <ResultList items={actions} numbered />,
    },
    {
      title: "Tips & Info",
      content: <ResultList items={tips} />,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50">
      {/* Logo */}
      <div className="w-full bg-white py-6 text-center">
        <Image src="/logo.svg" alt="Logo" width={160} height={40} className="mx-auto h-10" />
      </div>

      {/* Hero banner */}
      <div className="w-full bg-linear-to-br from-blue-600 to-blue-700 px-4 py-12 text-center text-white">
        <h1 className="text-2xl font-bold md:text-3xl">
          Jouw persoonlijke resultaten
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-blue-100">
          We hebben je antwoorden geanalyseerd. Hieronder vind je de
          belangrijkste inzichten en een concreet plan voor je woontoekomst.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-blue-100">
          <span className="flex items-center gap-1.5">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Toekomst inzichten
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.841m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            </svg>
            Actieplan beschikbaar
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
            Extra tips & info
          </span>
        </div>
      </div>

      {/* Accordion sections */}
      <div className="w-full max-w-2xl px-4 py-10">
        {data ? (
          <Accordion.Root
            defaultValue={[sections[0].title]}
            className="flex flex-col gap-4"
          >
            {sections.map((section, i) => (
              <Accordion.Item
                key={section.title}
                value={section.title}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-zinc-50">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="flex-1 text-base font-semibold text-blue-700">
                      {section.title}
                    </span>
                    <ChevronIcon className="shrink-0 text-zinc-400 transition-transform duration-200 group-data-panel-open:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
                  <div className="border-t border-zinc-100 px-5 py-4 pl-17">
                    {section.content}
                  </div>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        ) : (
          <div className="text-center text-zinc-500">
            <p>Geen resultaten gevonden.</p>
            <Link
              href="/survey/adres"
              className="mt-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Vul de survey in
            </Link>
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            onClick={handleReset}
            className="text-sm text-zinc-500 underline hover:text-zinc-700"
          >
            Opnieuw beginnen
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
