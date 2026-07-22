import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <div className="w-full max-w-lg text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
          Multistep Form
        </h1>
        <p className="mt-4 text-lg text-zinc-600">
          Vul de vragenlijst in en ontvang een vrijblijvende offerte
        </p>
        <Link
          href="/survey/adres"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Start de survey
        </Link>
      </div>
    </div>
  );
}
