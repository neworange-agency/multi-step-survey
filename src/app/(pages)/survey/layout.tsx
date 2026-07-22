import type { Metadata } from "next";
import Image from "next/image";
import { FormProvider } from "@/components/form-provider";
import { content } from "@/content";

export const metadata: Metadata = content.survey.metadata;

const steps = [
  { id: "adres", path: "adres", question: "Adresgegevens" },
  {
    id: "omgeving",
    path: "omgeving",
    question: "Parkeren & omgeving",
    condition: {
      field: "city",
      values: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag"],
    },
  },
  { id: "budget", path: "budget", question: "Budget" },
  {
    id: "financiering",
    path: "financiering",
    question: "Financiering",
    condition: {
      field: "budget",
      values: ["50000-100000", "> 100000"],
    },
  },
  { id: "woning", path: "woning", question: "Woningdetails" },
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
