import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <div className="w-full max-w-md text-center">
        <h1 className="text-6xl font-bold text-zinc-300">404</h1>
        <h2 className="mt-4 text-lg font-semibold text-zinc-900">
          Pagina niet gevonden
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          De pagina die u zoekt bestaat niet of is verplaatst.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Terug naar home
        </Link>
      </div>
    </div>
  );
}
