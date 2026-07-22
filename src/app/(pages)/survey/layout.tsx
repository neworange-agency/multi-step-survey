import type { Metadata } from "next";
import { FormProvider } from "@/components/form-provider";

export const metadata: Metadata = {
  title: "Survey — Multi-Step Survey",
  description: "Vul de vragenlijst in en ontvang een vrijblijvende offerte.",
};

const steps = [
  { id: "adres", path: "adres" },
  { id: "budget", path: "budget" },
  { id: "wensen", path: "wensen" },
  { id: "contact", path: "contact" },
];

export default function SurveyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 shadow-sm">
        <FormProvider steps={steps}>{children}</FormProvider>
      </div>
    </div>
  );
}
