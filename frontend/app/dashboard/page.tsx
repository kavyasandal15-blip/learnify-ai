"use client";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import {
  BookOpen,
  Brain,
  ArrowRight,
  Upload,
  Trophy,
  Clock,
  Flame,
  BarChart3,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import UploadDialog from "@/components/dashboard/UploadDialog";
import Link from "next/link";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState({
  courses: 0,
  average_quiz: 0,
  learning_time: 0,
});
const [latestCourse, setLatestCourse] = useState<any>(null);
const router = useRouter();
const [userName, setUserName] = useState("User");
const [userInitial, setUserInitial] = useState("U");
const [searchQuery, setSearchQuery] = useState("");
const [searchResults, setSearchResults] = useState<any[]>([]);

useEffect(() => {
  async function loadDashboard() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    console.log("User ID:", user?.id);

    if (!user) {
      router.push("/login");
      return;
    }

    const name =
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "User";

    setUserName(name);
    setUserInitial(name.charAt(0).toUpperCase());

    try {
      const response = await fetch(
  `http://127.0.0.1:8000/dashboard?user_id=${user.id}`
);
      const data = await response.json();
      setDashboard(data);

      const latestResponse = await fetch(
  `http://127.0.0.1:8000/continue-learning?user_id=${user.id}`
);

      const latestData = await latestResponse.json();
      setLatestCourse(latestData);
    } catch (error) {
      console.error("Dashboard fetch failed:", error);
    }
  }

  loadDashboard();
}, []);
async function handleLogout() {
  await supabase.auth.signOut();
  window.location.href = "/login";
}
async function searchCourses(query: string) {
  setSearchQuery(query);

  if (!query.trim()) {
    setSearchResults([]);
    return;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/search?user_id=${user.id}&query=${encodeURIComponent(
        query
      )}`
    );

    const data = await response.json();
    setSearchResults(data);
  } catch (err) {
    console.error(err);
  }
}
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}

      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-xl">
              L
            </div>

            <div>
              <h1 className="text-xl font-bold">
                Learnify AI
              </h1>

              <p className="text-sm text-slate-500">
                Learning Hub
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3">

            <div className="h-11 w-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
              {userInitial}
            </div>

          </div>

        </div>
      </header>

      <div className="mx-auto max-w-7xl p-8">

        <div className="mb-8 flex items-center justify-between">

  <div>

    <h2 className="text-4xl font-bold">
      👋 Welcome Back, {userName}
    </h2>

    <p className="mt-2 text-slate-500">
      Ready to continue your AI learning journey?
    </p>

  </div>

  <button
    onClick={handleLogout}
    className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-600"
  >
    Logout
  </button>

</div>
<div className="mb-8 flex items-center justify-between">

  <div>
    ...
  </div>

  <button>Logout</button>

</div>

{/* 🔍 Search Bar */}
<div className="mt-8 relative">

  <div className="flex items-center rounded-2xl border bg-white px-4 py-3 shadow-sm">

    <Search className="mr-3 text-slate-500" />

    <input
      type="text"
      placeholder="Search courses, chapters, topics, lessons..."
      value={searchQuery}
      onChange={(e) => searchCourses(e.target.value)}
      className="w-full outline-none"
    />

  </div>

  {searchResults.length > 0 && (
    <div className="absolute z-20 mt-2 w-full rounded-2xl border bg-white shadow-lg">

      {searchResults.map((result, index) => (
        <button
          key={index}
          onClick={() => router.push(`/course/${result.course_id}`)}
          className="flex w-full justify-between border-b p-4 text-left hover:bg-slate-50"
        >
          <div>
            <p className="font-semibold">{result.title}</p>
            <p className="text-sm text-slate-500">{result.type}</p>
          </div>

          <ArrowRight className="text-slate-400" />
        </button>
      ))}

    </div>
  )}

</div>

        {/* Create Course */}

        <div className="mt-10 rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>

              <h3 className="text-3xl font-bold">
                Create a New AI Course
              </h3>

              <p className="mt-3 opacity-90">
                Upload any PDF and let AI transform it into
                an interactive learning experience.
              </p>

            </div>

            <UploadDialog />
            

          </div>

        </div>
        {/* Dashboard Stats */}

<div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-3xl bg-white p-6 shadow-sm border">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">Courses</p>
        <h2 className="mt-2 text-3xl font-bold">
  {dashboard.courses}
</h2>
      </div>

      <div className="rounded-2xl bg-indigo-100 p-4">
        <BookOpen className="text-indigo-600" />
      </div>
    </div>
  </div>

  <div className="rounded-3xl bg-white p-6 shadow-sm border">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">Learning Streak</p>
        <h2 className="mt-2 text-3xl font-bold">7 Days</h2>
      </div>

      <div className="rounded-2xl bg-orange-100 p-4">
        <Flame className="text-orange-500" />
      </div>
    </div>
  </div>

  <div className="rounded-3xl bg-white p-6 shadow-sm border">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">Average Quiz</p>
        <h2 className="mt-2 text-3xl font-bold">
  {dashboard.average_quiz}%
</h2>
      </div>

      <div className="rounded-2xl bg-green-100 p-4">
        <BarChart3 className="text-green-600" />
      </div>
    </div>
  </div>

  <div className="rounded-3xl bg-white p-6 shadow-sm border">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">Learning Time</p>
        <h2 className="mt-2 text-3xl font-bold">
  {dashboard.learning_time} hrs
</h2>
      </div>

      <div className="rounded-2xl bg-violet-100 p-4">
        <Clock className="text-violet-600" />
      </div>
    </div>
  </div>

</div>

        {/* Grid */}

        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          {/* Continue Learning */}

          {/* Continue Learning */}

<div className="rounded-3xl bg-white p-8 shadow-sm border">

  <div className="flex items-center gap-3">

    <BookOpen className="text-indigo-600" />

    <h3 className="text-2xl font-bold">
      Continue Learning
    </h3>

  </div>

  {latestCourse ? (
  <div className="mt-8 rounded-2xl border p-6 bg-gradient-to-r from-indigo-50 to-white">
    <h4 className="text-2xl font-bold">
      {latestCourse.title}
    </h4>

    <p className="mt-3 text-slate-600 line-clamp-2">
      {latestCourse.description}
    </p>

    <div className="mt-6">
      <div className="flex justify-between text-sm">
        <span>Progress</span>
        <span>{latestCourse.completion_percentage}%</span>
      </div>

      <div className="mt-2 h-3 rounded-full bg-slate-200">
        <div
          className="h-3 rounded-full bg-indigo-600"
          style={{
            width: `${latestCourse.completion_percentage}%`,
          }}
        />
      </div>
    </div>

    <button
  onClick={() => router.push(`/course/${latestCourse.id}`)}
  className="mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700 transition"
>
  Resume Learning →
</button>
  </div>
) : (
  <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-8 py-14 text-center">
    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100">
      <BookOpen className="h-10 w-10 text-indigo-600" />
    </div>

    <h4 className="mt-6 text-2xl font-bold text-slate-800">
      No course in progress
    </h4>

    <p className="mt-3 max-w-md text-slate-500">
      Upload a PDF and let AI transform it into an interactive learning course with lessons, quizzes, and your own AI tutor.
    </p>

    <div className="mt-8">
      <UploadDialog />
    </div>
  </div>
)}

</div>

          {/* Quick Actions */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="flex items-center gap-3">

              <Brain className="text-indigo-600" />

              <h3 className="text-2xl font-bold">
                Quick Actions
              </h3>

            </div>

            <div className="mt-8 grid grid-cols-2 gap-5">

              <button className="rounded-2xl border p-6 hover:bg-slate-50">
                <Upload className="mx-auto mb-3 text-indigo-600" />
                Upload PDF
              </button>

              <button className="rounded-2xl border p-6 hover:bg-slate-50">
                <Brain className="mx-auto mb-3 text-indigo-600" />
                AI Tutor
              </button>

              <button className="rounded-2xl border p-6 hover:bg-slate-50">
                <Trophy className="mx-auto mb-3 text-indigo-600" />
                Quiz
              </button>

              <button className="rounded-2xl border p-6 hover:bg-slate-50">
                <Link href="/library">
  <div className="rounded-2xl border bg-white p-6 text-center transition hover:shadow-lg hover:-translate-y-1">
    <BookOpen className="mx-auto mb-4 h-8 w-8 text-indigo-600" />
    <p className="font-semibold">My Library</p>
  </div>
</Link>
              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}