import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations } from "@/lib/data";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return destinations.map((d) => ({ id: d.id }));
}

export default async function DestinationPage({ params }: PageProps) {
  const { id } = await params;
  const dest = destinations.find((d) => d.id === id);
  if (!dest) notFound();

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-800 mb-8 transition-colors"
        >
          ← Back to destinations
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <span className="text-6xl">{dest.flag}</span>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {dest.city}, {dest.country}
            </h1>
            <p className="text-gray-500 mt-1">
              {dest.language}{" "}
              <span className="text-gray-400 ml-2 font-light">
                {dest.languageNative}
              </span>
            </p>
          </div>
        </div>

        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          10 Essential Words
        </h2>

        <div className="flex flex-col gap-3">
          {dest.words.map((word, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 shadow-sm border border-gray-100"
            >
              <span className="text-2xl font-bold text-indigo-400 w-7 shrink-0 text-right">
                {i + 1}
              </span>

              <div className="flex-1 min-w-0">
                <p className="text-xl font-semibold text-gray-900 leading-tight">
                  {word.native}
                </p>
                <p className="text-sm text-gray-500 mt-0.5">{word.meaning}</p>
              </div>

              <div className="text-right shrink-0">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
                  Say it as
                </p>
                <p className="text-sm font-medium text-indigo-600 italic">
                  {word.pronunciation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
