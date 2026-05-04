import Link from "next/link";
import { destinations } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Lingo
          </h1>
          <p className="text-xl text-gray-500">
            Pick a destination. Learn the language.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {destinations.map((dest) => (
            <Link
              key={dest.id}
              href={`/destination/${dest.id}`}
              className="group flex flex-col items-center gap-3 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 hover:-translate-y-1 transition-all duration-200"
            >
              <span className="text-5xl">{dest.flag}</span>
              <div className="text-center">
                <p className="font-semibold text-gray-900 text-sm leading-tight">
                  {dest.city}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{dest.language}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
