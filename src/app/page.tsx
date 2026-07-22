import Link from "next/link";
import Image from "next/image";
import { content } from "@/content";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4">
      <Image src="/logo.svg" alt="Logo" className="mb-8" height={40} width={40} />
      <h1 className="text-2xl font-bold text-zinc-900">
        {content.home.title}
      </h1>
      <p className="mt-2 text-zinc-600">{content.home.subtitle}</p>
      <Link
        href="/survey/adres"
        className="mt-8 rounded-lg bg-blue-600 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        {content.home.cta}
      </Link>
    </div>
  );
}
