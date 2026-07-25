"use client";
import { useEffect, useState } from "react";
import { Upload, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import Quiz from "@/components/dashboard/Quiz";
import { supabase } from "@/lib/supabase";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function UploadDialog() {
  const [open, setOpen] = useState(false);

  const [fileName, setFileName] = useState("");

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [course, setCourse] = useState<any>(null);

  const [courseId, setCourseId] =
    useState<number | null>(null);

  const [completedLessons, setCompletedLessons] =
    useState<string[]>([]);

  const handleUpload = async () => {
  if (!selectedFile) {
    alert("Please select a PDF first.");
    return;
  }

  setLoading(true);

  try {
    // Get logged-in user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("user_id", user.id);

    const response = await fetch(
      "http://127.0.0.1:8000/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    const data = await response.json();

    setCourse(data.course);
    setCourseId(data.course_id);

    alert("🎉 Course Generated Successfully!");

setOpen(false);
setSelectedFile(null);
setFileName("");

window.location.reload();
  } catch (error) {
    console.error(error);
    alert("❌ Upload Failed");
  } finally {
    setLoading(false);
  }
};

  const markLessonComplete = async (
    chapterIndex: number,
    topicIndex: number,
    lessonIndex: number
  ) => {
    if (!courseId) return;

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/progress",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            course_id: courseId,
            chapter_index: chapterIndex,
            topic_index: topicIndex,
            lesson_index: lessonIndex,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save progress");
      }

      const key = `${chapterIndex}-${topicIndex}-${lessonIndex}`;

      setCompletedLessons((prev) => {
        if (prev.includes(key)) return prev;
        return [...prev, key];
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!courseId) return;

    const loadProgress = async () => {
      try {
        const response = await fetch(
          `http://127.0.0.1:8000/progress/${courseId}`
        );

        const data = await response.json();

        const completed = data.completed_lessons.map(
          (lesson: any) =>
            `${lesson.chapter_index}-${lesson.topic_index}-${lesson.lesson_index}`
        );

        setCompletedLessons(completed);
      } catch (err) {
        console.error(err);
      }
    };

    loadProgress();
  }, [courseId]);

  const totalLessons =
    course?.chapters?.reduce(
      (chapterTotal: number, chapter: any) =>
        chapterTotal +
        (chapter.topics ?? []).reduce(
          (topicTotal: number, topic: any) =>
            topicTotal + (topic.lessons?.length ?? 0),
          0
        ),
      0
    ) || 0;

  const completionPercentage =
    totalLessons === 0
      ? 0
      : Math.round(
          (completedLessons.length / totalLessons) * 100
        );

  const firstIncompleteLesson = (() => {
    if (!course) return null;

    for (let c = 0; c < course.chapters.length; c++) {
      for (let t = 0; t < course.chapters[c].topics.length; t++) {
        for (
          let l = 0;
          l < course.chapters[c].topics[t].lessons.length;
          l++
        ) {
          const key = `${c}-${t}-${l}`;

          if (!completedLessons.includes(key)) {
            return key;
          }
        }
      }
    }

    return null;
  })();

  return (
        <>
      {/* Open Button */}
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-slate-100"
      >
        ✨ Create Course
      </button>

      {/* Upload Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-xl rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Create New AI Course
            </DialogTitle>
          </DialogHeader>

          <label
            htmlFor="pdf"
            className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-indigo-300 p-12 transition hover:bg-indigo-50"
          >
            <Upload className="mb-5 h-12 w-12 text-indigo-600" />

            <p className="text-lg font-semibold">
              Drag & Drop your PDF
            </p>

            <p className="mt-2 text-slate-500">
              or click to browse
            </p>

            <input
              id="pdf"
              type="file"
              accept=".pdf"
              hidden
              onChange={(e) => {
                if (e.target.files?.length) {
                  setSelectedFile(e.target.files[0]);
                  setFileName(e.target.files[0].name);
                }
              }}
            />
          </label>

          {fileName && (
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-slate-100 p-4">
              <FileText className="text-indigo-600" />
              <span>{fileName}</span>
            </div>
          )}

          <Button
            className="mt-6 w-full rounded-xl"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading
              ? "Generating AI Course..."
              : "Upload PDF"}
          </Button>
        </DialogContent>
      </Dialog>

      {/* AI Generated Course */}
      {course && (
        <div className="mx-auto mt-12 max-w-5xl rounded-3xl bg-white p-8 shadow-xl">

          {/* Overall Progress */}
          <div className="mb-8 rounded-2xl border bg-slate-50 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">
                📈 Overall Progress
              </h2>

              <span className="text-lg font-bold text-indigo-600">
                {completionPercentage}%
              </span>
            </div>

            <div className="mt-4 h-3 w-full rounded-full bg-slate-200">
              <div
                className="h-3 rounded-full bg-indigo-600 transition-all duration-500"
                style={{
                  width: `${completionPercentage}%`,
                }}
              />
            </div>

            <p className="mt-3 text-slate-600">
              {completedLessons.length} of{" "}
              {totalLessons} lessons completed
            </p>
          </div>

          {/* Resume Learning */}
          {firstIncompleteLesson && (
            <div className="mb-8 rounded-2xl border-l-4 border-indigo-600 bg-indigo-50 p-5">
              <h3 className="text-lg font-bold text-indigo-700">
                ▶ Resume Learning
              </h3>

              <p className="mt-2 text-slate-700">
                Continue from your next unfinished lesson.
              </p>
            </div>
          )}

          <h1 className="text-4xl font-bold text-indigo-700">
            {course.course_title}
          </h1>

          <p className="mt-4 text-lg text-slate-700">
            {course.course_description}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-xl bg-indigo-50 p-4 text-slate-900">
              <h3 className="font-semibold">
                Difficulty
              </h3>

              <p>{course.difficulty}</p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4 text-slate-900">
              <h3 className="font-semibold">
                Estimated Time
              </h3>

              <p>
                {course.estimated_learning_time}
              </p>
            </div>

            <div className="rounded-xl bg-indigo-50 p-4 text-slate-900">
              <h3 className="font-semibold">
                Prerequisites
              </h3>

              <p>
                {Array.isArray(course.prerequisites)
                  ? course.prerequisites.join(", ")
                  : course.prerequisites}
              </p>
            </div>
          </div>

                    <div className="mt-8">
            <h2 className="mb-4 text-2xl font-bold text-indigo-700">
              🎯 Learning Objectives
            </h2>

            <ul className="list-disc space-y-2 pl-6 text-slate-700">
              {course.learning_objectives?.map(
                (objective: string, index: number) => (
                  <li key={index}>{objective}</li>
                )
              )}
            </ul>
          </div>

          <div className="mt-10">
            <h2 className="mb-5 text-3xl font-bold text-indigo-700">
              📚 Course Chapters
            </h2>

            <div className="space-y-6">
              {course.chapters?.map(
                (chapter: any, chapterIndex: number) => (
                  <div
                    key={chapterIndex}
                    className="rounded-2xl border p-6 shadow-sm"
                  >
                    <h3 className="text-2xl font-bold">
                      {chapter.chapter_title}
                    </h3>

                    <div className="mt-5 space-y-6">
                      {chapter.topics?.map(
                        (
                          topic: any,
                          topicIndex: number
                        ) => (
                          <div key={topicIndex}>
                            <h4 className="text-xl font-bold text-indigo-600">
                              {topic.topic_title}
                            </h4>

                            <ul className="mt-4 space-y-4">
                              {topic.lessons?.map(
                                (
                                  lesson: any,
                                  lessonIndex: number
                                ) => {
                                  const lessonKey = `${chapterIndex}-${topicIndex}-${lessonIndex}`;

                                  const completed =
                                    completedLessons.includes(
                                      lessonKey
                                    );

                                  const isNextLesson =
                                    lessonKey ===
                                    firstIncompleteLesson;

                                  return (
                                    <li
                                      key={lessonIndex}
                                      className={`rounded-xl border p-5 shadow-sm transition-all ${
                                        isNextLesson
                                          ? "border-indigo-500 bg-indigo-50"
                                          : "border-slate-200 bg-slate-50"
                                      }`}
                                    >
                                      <h5 className="text-lg font-bold text-slate-900">
                                        {
                                          lesson.lesson_title
                                        }
                                      </h5>

                                      <p className="mt-3 text-slate-700">
                                        {
                                          lesson.explanation
                                        }
                                      </p>

                                      <div className="mt-4 rounded-lg bg-white p-4">
                                        <p className="font-semibold text-indigo-600">
                                          Summary
                                        </p>

                                        <p className="mt-2 text-slate-700">
                                          {
                                            lesson.summary
                                          }
                                        </p>
                                      </div>

                                      {isNextLesson && (
                                        <div className="mt-4 rounded-lg border border-indigo-300 bg-indigo-100 px-3 py-2 text-sm font-semibold text-indigo-700">
                                          ▶ Resume Here
                                        </div>
                                      )}

                                      <Button
                                        className="mt-4"
                                        disabled={completed}
                                        onClick={() =>
                                          markLessonComplete(
                                            chapterIndex,
                                            topicIndex,
                                            lessonIndex
                                          )
                                        }
                                      >
                                        {completed
                                          ? "✅ Completed"
                                          : "Mark Complete"}
                                      </Button>
                                    </li>
                                  );
                                }
                              )}
                            </ul>
                          </div>
                        )
                      )}
                    <div className="mt-8 border-t pt-6">
  <Quiz
    courseId={courseId!}
    chapterIndex={chapterIndex}
  />
</div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
                  </div>
      )}
    </>
  );
}