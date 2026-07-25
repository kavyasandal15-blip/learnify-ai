"use client";

import { useState } from "react";
import { Upload, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function UploadDialog() {
  const [open, setOpen] = useState(false);
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [course, setCourse] = useState<any>(null);

  const [courseId, setCourseId] = useState<number | null>(null);

  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a PDF first.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("file", selectedFile);

      const response = await fetch(
        "http://127.0.0.1:8000/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const text = await response.text();

      console.log(text);

      if (!response.ok) {
        alert(text);
        throw new Error(text);
      }

      const data = JSON.parse(text);

      setCourse(data.course);

      setCourseId(data.course_id);

      alert("🎉 Course Generated Successfully!");

      setOpen(false);

      setSelectedFile(null);

      setFileName("");
    } catch (err) {
      console.error(err);

      alert("Upload Failed");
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
      await fetch(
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

      const key = `${chapterIndex}-${topicIndex}-${lessonIndex}`;

      setCompletedLessons((prev) => [...prev, key]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
          <Button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2"
      >
        <Upload className="w-4 h-4" />
        Upload PDF
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">

          <DialogHeader>
            <DialogTitle>
              Upload a PDF
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-5">

            <input
              type="file"
              accept=".pdf"
              onChange={(e) => {
                if (e.target.files?.length) {
                  setSelectedFile(e.target.files[0]);
                  setFileName(e.target.files[0].name);
                }
              }}
            />

            {fileName && (
              <div className="rounded-lg border p-3 bg-gray-50">

                <div className="flex items-center gap-2">

                  <FileText className="w-5 h-5 text-red-500" />

                  <span className="font-medium">
                    {fileName}
                  </span>

                </div>

              </div>
            )}

            <Button
              onClick={handleUpload}
              disabled={loading}
              className="w-full"
            >
              {loading
                ? "Generating AI Course..."
                : "Generate Course"}
            </Button>

          </div>

        </DialogContent>
      </Dialog>

      {course && (

        <div className="mt-10 space-y-6">

          <div className="border rounded-xl p-6 shadow">

            <h1 className="text-3xl font-bold">
              {course.title}
            </h1>

            <p className="mt-3 text-gray-600">
              {course.description}
            </p>

            <div className="mt-4">

              <h2 className="font-semibold text-lg">
                Learning Objectives
              </h2>

              <ul className="list-disc ml-6 mt-2">
                {course.objectives?.map(
                  (obj: string, index: number) => (
                    <li key={index}>
                      {obj}
                    </li>
                  )
                )}
              </ul>

            </div>
                      {course.chapters?.map(
            (chapter: any, chapterIndex: number) => (

              <div
                key={chapterIndex}
                className="border rounded-xl p-6 shadow-sm"
              >

                <h2 className="text-2xl font-bold mb-4">
                  Chapter {chapterIndex + 1}: {chapter.title}
                </h2>

                {chapter.topics?.map(
                  (topic: any, topicIndex: number) => (

                    <div
                      key={topicIndex}
                      className="mb-6 border rounded-lg p-4 bg-gray-50"
                    >

                      <h3 className="text-xl font-semibold mb-3">
                        {topic.title}
                      </h3>

                      <div className="space-y-4">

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

                            return (

                              <div
                                key={lessonIndex}
                                className="border rounded-lg p-4 bg-white shadow"
                              >

                                <h4 className="font-bold text-lg">
                                  {lesson.title}
                                </h4>

                                <p className="mt-2 text-gray-700">
                                  {lesson.content}
                                </p>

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

                              </div>

                            );

                          }
                        )}

                      </div>

                    </div>

                  )
                )}

              </div>

            )
          )}

        </div>

      )}
          </>
  );
}