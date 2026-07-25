"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AITutor from "@/components/dashboard/AITutor";

import Sidebar from "@/components/course/Sidebar";
import LessonContent from "@/components/course/LessonContent";
import Navigation from "@/components/course/Navigation";
import ProgressBar from "@/components/course/ProgressBar";

export default function CoursePage() {
  const { id } = useParams();

  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedChapter, setSelectedChapter] = useState(0);

  useEffect(() => {
    async function loadCourse() {
      try {
        const res = await fetch(`http://127.0.0.1:8000/course/${id}`);

        if (!res.ok) {
          throw new Error("Failed to load course");
        }

        const data = await res.json();
        setCourse(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      loadCourse();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading Course...
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-2xl">
        Course not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="mx-auto max-w-7xl p-8">

        <div className="mb-8 rounded-3xl bg-white p-8 shadow-md">

          <h1 className="text-4xl font-bold">
            {course.title}
          </h1>

          <p className="mt-4 text-slate-600 text-lg">
            {course.description}
          </p>

        </div>

        <ProgressBar
          progress={course.completion_percentage ?? 0}
        />

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">

          <Sidebar
            chapters={course.course.chapters}
            selectedChapter={selectedChapter}
            setSelectedChapter={setSelectedChapter}
          />

          <div className="grid lg:grid-cols-[1fr_320px] gap-6">

  <div>
    <LessonContent
      chapter={course.course.chapters[selectedChapter]}
    />

    <Navigation
      selectedChapter={selectedChapter}
      totalChapters={course.course.chapters.length}
      setSelectedChapter={setSelectedChapter}
    />
  </div>

  <AITutor />

</div>

        </div>

      </div>

    </div>
  );
}