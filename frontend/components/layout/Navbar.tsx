export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold">
            L
          </div>

          <span className="text-xl font-bold tracking-tight">
            Learnify AI
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-slate-600 hover:text-indigo-600 transition">
            Features
          </a>

          <a href="#" className="text-slate-600 hover:text-indigo-600 transition">
            How it Works
          </a>

          <a href="#" className="text-slate-600 hover:text-indigo-600 transition">
            Pricing
          </a>
        </nav>

        <button className="rounded-xl bg-indigo-600 px-5 py-2 text-white font-medium hover:bg-indigo-700 transition">
          Get Started
        </button>
      </div>
    </header>
  );
}