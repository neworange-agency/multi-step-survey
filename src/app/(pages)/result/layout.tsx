import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bedankt — Multi-Step Survey",
  description: "Uw aanvraag is ontvangen.",
};

export default function ResultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
