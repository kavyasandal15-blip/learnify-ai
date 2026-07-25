export default function Stats() {
  const stats = [
    {
      number: "10K+",
      label: "PDFs Processed",
    },
    {
      number: "98%",
      label: "Learning Accuracy",
    },
    {
      number: "24/7",
      label: "AI Tutor Available",
    },
    {
      number: "500+",
      label: "Courses Generated",
    },
  ];

  return (
    <section className="border-y bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="text-center">
            <h2 className="text-4xl font-bold text-indigo-600">
              {item.number}
            </h2>

            <p className="mt-2 text-slate-600">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}