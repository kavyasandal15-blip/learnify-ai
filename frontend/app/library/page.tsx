"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Search } from "lucide-react";

export default function LibraryPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadCourses() {
      const res = await fetch(
  `http://127.0.0.1:8000/library?user_id=${user.id}`
);
      const data = await res.json();
      setCourses(data);
    }

    loadCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-100 p-8">

      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              📚 My Library
            </h1>

            <p className="mt-2 text-slate-500">
              Continue learning from your AI-generated courses.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            ← Back to Dashboard
          </Link>

        </div>

        {/* Search */}

        <div className="relative mb-10">

          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />

          <input
            type="text"
            placeholder="Search your courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 shadow-sm outline-none focus:border-indigo-500"
          />

        </div>

        {/* Courses */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {filteredCourses.map((course) => (

            <div
              key={course.id}
              className="rounded-3xl bg-white p-6 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100">
                <BookOpen className="h-8 w-8 text-indigo-600" />
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                {course.title}
              </h2>

              <p className="mt-4 line-clamp-3 text-slate-600">
                {course.description}
              </p>

              <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
                  {course.difficulty}
                </span>

                <span>
                  {course.completion_percentage}% Complete
                </span>
              </div>

              <Link
                href={`/course/${course.id}`}
                className="mt-8 block rounded-xl bg-indigo-600 py-3 text-center font-semibold text-white transition hover:bg-indigo-700"
              >
                Continue Learning →
              </Link>

            </div>

          ))}

          {filteredCourses.length === 0 && (

            <div className="col-span-full rounded-3xl bg-white p-16 text-center shadow">

              <BookOpen className="mx-auto mb-4 h-12 w-12 text-slate-400" />

              <h2 className="text-2xl font-bold">
                No courses found
              </h2>

              <p className="mt-3 text-slate-500">
                Try searching with a different keyword.
              </p>

            </div>

          )}

        </div>

      </div>

    </main>
  );
}