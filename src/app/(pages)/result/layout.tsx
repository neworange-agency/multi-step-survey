import type { Metadata } from "next";
import { content } from "@/content";

export const metadata: Metadata = content.result.metadata;

export default function ResultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
