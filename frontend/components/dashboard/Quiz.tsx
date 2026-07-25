"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface QuizProps {
  courseId: number;
  chapterIndex: number;
}

export default function Quiz({
  courseId,
  chapterIndex,
}: QuizProps) {
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<any>(null);

  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const loadQuiz = async () => {
    setLoading(true);
    setSubmitted(false);
    setAnswers({});
    setScore(0);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/quiz?course_id=${courseId}&chapter_index=${chapterIndex}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();
      setQuiz(data.quiz);
    } catch (err) {
      console.error(err);
      alert("Failed to load quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionIndex: number, value: any) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: value,
    }));
  };

  const submitQuiz = () => {
    let marks = 0;

    quiz.questions.forEach((q: any, index: number) => {
      const userAnswer = answers[index];

      if (q.type === "short_answer") {
        if (
          userAnswer &&
          userAnswer.trim().toLowerCase() ===
            q.correct_answer.trim().toLowerCase()
        ) {
          marks++;
        }
      } else {
        if (userAnswer === q.correct_answer) {
          marks++;
        }
      }
    });

    setScore(marks);
    setSubmitted(true);
  };

  const retryQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  return (
    <div className="mt-8 rounded-2xl border bg-slate-50 p-6">
      <Button
        onClick={loadQuiz}
        disabled={loading}
        className="w-full"
      >
        {loading ? "Generating Quiz..." : "📝 Take Chapter Quiz"}
      </Button>

      {quiz && (
        <div className="mt-6">

          <h2 className="mb-6 text-2xl font-bold text-indigo-700">
            {quiz.chapter_title}
          </h2>

          {submitted && (
            <div className="mb-6 rounded-xl border border-green-300 bg-green-100 p-5">
              <h3 className="text-xl font-bold">
                🎉 Quiz Completed
              </h3>

              <p className="mt-2 text-lg">
                Score:
                <span className="font-bold">
                  {" "}
                  {score} / {quiz.questions.length}
                </span>
              </p>

              <p className="font-semibold text-green-700">
                {Math.round(
                  (score / quiz.questions.length) * 100
                )}
                %
              </p>
            </div>
          )}

          {quiz.questions.map(
            (question: any, index: number) => (
              <div
                key={index}
                className="mb-6 rounded-xl border bg-white p-5 shadow"
              >
                <p className="mb-4 font-semibold text-slate-900">
                  {index + 1}. {question.question}
                </p>
                                {/* MCQ */}
                {question.type === "mcq" &&
                  question.options?.map((option: string, i: number) => (
                    <label
                      key={i}
                      className="mb-2 flex cursor-pointer items-center gap-3 rounded-lg border border-slate-300 bg-white p-3 text-slate-900 hover:bg-indigo-50"
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        disabled={submitted}
                        checked={answers[index] === option}
                        onChange={() =>
                          handleAnswer(index, option)
                        }
                      />
                      <span className="text-slate-900 font-medium">
  {option}
</span>
                    </label>
                  ))}

                {/* TRUE / FALSE */}
                {question.type === "true_false" && (
                  <>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-300 bg-white p-3 text-slate-900 hover:bg-indigo-50">
                      <input
                        type="radio"
                        name={`question-${index}`}
                        disabled={submitted}
                        checked={answers[index] === true}
                        onChange={() =>
                          handleAnswer(index, true)
                        }
                      />
                      True
                    </label>

                    <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-300 bg-white p-3 text-slate-900 hover:bg-indigo-50">
                      <input
                        type="radio"
                        name={`question-${index}`}
                        disabled={submitted}
                        checked={answers[index] === false}
                        onChange={() =>
                          handleAnswer(index, false)
                        }
                      />
                      False
                    </label>
                  </>
                )}

                {/* SHORT ANSWER */}
                {question.type === "short_answer" && (
                  <textarea
                    rows={4}
                    disabled={submitted}
                    value={answers[index] || ""}
                    onChange={(e) =>
                      handleAnswer(index, e.target.value)
                    }
                    placeholder="Type your answer..."
                    className="w-full rounded-lg border p-3"
                  />
                )}

                {/* RESULT */}
                {submitted && (
                  <div className="mt-5 rounded-lg border border-slate-300 bg-slate-100 p-4 text-slate-900">
                    <p>
                      <strong>Your Answer:</strong>{" "}
                      {answers[index] !== undefined
                        ? String(answers[index])
                        : "Not Answered"}
                    </p>

                    <p className="mt-2 text-green-700">
                      <strong>Correct Answer:</strong>{" "}
                      {String(question.correct_answer)}
                    </p>

                    <p className="mt-2 text-slate-700">
                      <strong>Explanation:</strong>{" "}
                      {question.explanation}
                    </p>
                  </div>
                )}
              </div>
            )
          )}

          {!submitted ? (
            <Button
              onClick={submitQuiz}
              className="w-full"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={retryQuiz}
              className="w-full"
            >
              🔄 Retry Quiz
            </Button>
          )}
        </div>
      )}
    </div>
  );
}