"use client";

interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({
  progress,
}: ProgressBarProps) {
  return (
    <div className="mb-8 rounded-2xl bg-white p-6 shadow-md">

      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">
          Course Progress
        </h3>

        <span className="font-semibold">
          {progress}%
        </span>
      </div>

      <div className="mt-4 h-3 rounded-full bg-slate-200">

        <div
          className="h-3 rounded-full bg-indigo-600 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />

      </div>

    </div>
  );
}