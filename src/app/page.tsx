import Calculator from "@/components/Calculator";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black_25%,transparent_75%)]" />
        <div className="animate-blob absolute -top-40 -left-24 h-96 w-96 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="animate-blob animation-delay-2000 absolute top-1/4 -right-32 h-[26rem] w-[26rem] rounded-full bg-fuchsia-600/20 blur-3xl" />
        <div className="animate-blob animation-delay-4000 absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-sky-600/20 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col">
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 pt-5 pb-2 sm:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-fuchsia-500 text-base font-bold text-white shadow-lg shadow-indigo-500/40 ring-1 ring-white/20">
              S
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-[0.26em] text-white">
                SHAHZAIN
              </p>
              <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-zinc-500">
                Premium Calculator
              </p>
            </div>
          </div>
          </header>

        <div className="flex flex-1 items-center justify-center px-4 py-4">
          <Calculator />
        </div>

        <footer className="flex items-center justify-center gap-1.5 px-6 py-4 text-xs text-zinc-500">
          <span>Crafted with</span>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="text-fuchsia-400"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span>
            by <span className="font-semibold text-zinc-200">Shahzain</span>
          </span>
          <span className="mx-1 text-zinc-700">·</span>
          <span>{new Date().getFullYear()}</span>
        </footer>
      </div>
    </main>
  );
}