"use client";

interface LessonContentProps {
  chapter: any;
}

export default function LessonContent({
  chapter,
}: LessonContentProps) {
  return (
    <div className="flex-1 rounded-3xl bg-white p-8 shadow-md">

      <h2 className="text-3xl font-bold text-indigo-600">
        {chapter.chapter_title}
      </h2>

      <div className="mt-8 space-y-10">

        {chapter?.topics?.map((topic: any, topicIndex: number) => (

          <div key={topicIndex}>

            <h3 className="text-2xl font-semibold">
              {topic.topic_title}
            </h3>

            <div className="mt-6 space-y-8">

              {topic.lessons.map((lesson: any, lessonIndex: number) => (

                <div
                  key={lessonIndex}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >

                  <h4 className="text-xl font-bold">
                    {lesson.lesson_title}
                  </h4>

                  <p className="mt-4 leading-8 text-slate-700">
                    {lesson.explanation}
                  </p>

                  <div className="mt-6 rounded-xl bg-indigo-50 p-5">
                    <h5 className="font-semibold text-indigo-700">
                      💡 Key Takeaways
                    </h5>

                    <ul className="mt-3 list-disc pl-6 space-y-2">
                      {lesson.key_takeaways?.map(
                        (item: string, index: number) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="mt-6 rounded-xl bg-orange-50 p-5">
                    <h5 className="font-semibold text-orange-700">
                      ⚠ Important Notes
                    </h5>

                    <ul className="mt-3 list-disc pl-6 space-y-2">
                      {lesson.important_notes?.map(
                        (item: string, index: number) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="mt-6 rounded-xl bg-blue-50 p-5">
                    <h5 className="font-semibold text-blue-700">
                      🌍 Real World Example
                    </h5>

                    <p className="mt-3 text-slate-700">
                      {lesson.real_world_example}
                    </p>
                  </div>

                  <div className="mt-6 rounded-xl bg-green-50 p-5">
                    <h5 className="font-semibold text-green-700">
                      📝 Summary
                    </h5>

                    <p className="mt-3 text-slate-700">
                      {lesson.summary}
                    </p>
                  </div>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}