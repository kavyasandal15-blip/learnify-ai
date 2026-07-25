"use client";

interface NavigationProps {
  selectedChapter: number;
  totalChapters: number;
  setSelectedChapter: (index: number) => void;
}

export default function Navigation({
  selectedChapter,
  totalChapters,
  setSelectedChapter,
}: NavigationProps) {
  return (
    <div className="mt-10 flex items-center justify-between">

      <button
        disabled={selectedChapter === 0}
        onClick={() => setSelectedChapter(selectedChapter - 1)}
        className="rounded-xl bg-slate-200 px-6 py-3 disabled:opacity-50 hover:bg-slate-300 transition"
      >
        ← Previous Chapter
      </button>

      <button
        disabled={selectedChapter === totalChapters - 1}
        onClick={() => setSelectedChapter(selectedChapter + 1)}
        className="rounded-xl bg-indigo-600 px-6 py-3 text-white disabled:opacity-50 hover:bg-indigo-700 transition"
      >
        Next Chapter →
      </button>

    </div>
  );
}