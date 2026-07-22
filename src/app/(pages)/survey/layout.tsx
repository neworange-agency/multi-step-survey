import type { Metadata } from "next";
import Image from "next/image";
import { FormProvider } from "@/components/form-provider";

export const metadata: Metadata = {
  title: "Survey — Multi-Step Survey",
  description: "Vul de vragenlijst in en ontvang een vrijblijvende offerte.",
};

const steps = [
  { id: "adres", path: "adres", question: "Adresgegevens" },
  { id: "budget", path: "budget", question: "Budget" },
  { id: "wensen", path: "wensen", question: "Uw wensen" },
  { id: "contact", path: "contact", question: "Contactgegevens" },
];

export default function SurveyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-4 py-12">
      <Image src="/logo.svg" alt="Logo" width={160} height={40} className="mb-8 h-10" />
      <div className="w-full max-w-lg">
        <FormProvider steps={steps}>{children}</FormProvider>
      </div>
    </div>
  );
}
