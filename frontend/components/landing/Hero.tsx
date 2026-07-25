import { ArrowRight, BookOpen, Brain, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

<div className="absolute right-20 bottom-20 h-72 w-72 rounded-full bg-purple-200/30 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:flex lg:items-center lg:justify-between">

        <div className="max-w-2xl">

          <div className="mb-6 inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
            <Sparkles className="mr-2 h-4 w-4" />
            AI-Powered Learning Platform
          </div>

          <h1 className="text-5xl font-extrabold leading-tight text-slate-900 lg:text-7xl">
            Transform
            <span className="text-indigo-600"> PDFs </span>
            Into Interactive Courses
          </h1>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Upload books, notes, research papers, or documentation and let AI
            generate a complete learning experience with lessons, quizzes,
            progress tracking and your personal AI tutor.
          </p>

          <div className="mt-10 flex gap-4">

            <button className="flex items-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700">
              Start Learning
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>

            <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100">
              Watch Demo
            </button>

          </div>

        </div>

        <div className="mt-20 lg:mt-0">

          <div className="rounded-3xl border bg-white p-8 shadow-xl">

            <div className="space-y-5">

              <div className="flex items-center gap-3 rounded-xl bg-slate-100 p-4">
                <BookOpen className="text-indigo-600" />
                Upload PDF
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-100 p-4">
                <Brain className="text-purple-600" />
                AI Generates Course
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-slate-100 p-4">
                <Sparkles className="text-emerald-600" />
                Learn Interactively
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}