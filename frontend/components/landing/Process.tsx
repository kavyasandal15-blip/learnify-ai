import {
  FileText,
  BrainCircuit,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Upload PDF",
    desc: "Books, notes, documentation or research papers.",
  },
  {
    icon: BrainCircuit,
    title: "AI Understands",
    desc: "LLM analyzes and structures the content.",
  },
  {
    icon: BookOpen,
    title: "Interactive Course",
    desc: "Lessons, summaries and quizzes are generated.",
  },
  {
    icon: GraduationCap,
    title: "Master Faster",
    desc: "Learn with AI Tutor and track your progress.",
  },
];

export default function Process() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold">
          How Learnify Works
        </h2>

        <p className="mt-4 text-center text-slate-500">
          Turn any PDF into an interactive learning journey in minutes.
        </p>

        <div className="mt-20 grid gap-8 md:grid-cols-4">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={index}
                className="rounded-3xl border bg-slate-50 p-8 transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100">
                  <Icon className="text-indigo-600" />
                </div>

                <h3 className="text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-slate-500">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}