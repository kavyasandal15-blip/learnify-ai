"use client";

interface SidebarProps {
  chapters: any[];
  selectedChapter: number;
  setSelectedChapter: (index: number) => void;
}

export default function Sidebar({
  chapters,
  selectedChapter,
  setSelectedChapter,
}: SidebarProps) {
  return (
    <div className="w-80 rounded-3xl bg-white p-6 shadow-md h-fit sticky top-8">

      <h2 className="text-2xl font-bold mb-6">
        📚 Chapters
      </h2>

      <div className="space-y-3">

        {chapters.map((chapter, index) => (

          <button
            key={index}
            onClick={() => setSelectedChapter(index)}
            className={`w-full rounded-xl p-4 text-left transition-all

            ${
              selectedChapter === index
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-slate-100 hover:bg-indigo-100"
            }
            `}
          >
            <p className="font-semibold">
              Chapter {index + 1}
            </p>

            <p className="text-sm opacity-80 mt-1">
              {chapter.chapter_title}
            </p>

          </button>

        ))}

      </div>
    </div>
  );
}