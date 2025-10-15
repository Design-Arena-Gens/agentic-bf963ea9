import { EnchanterLogo } from "@/components/EnchanterLogo";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-sky-50 px-6 py-16 sm:px-12">
      <div className="absolute inset-x-0 top-[-30%] h-[60vh] rounded-[50%] bg-gradient-to-b from-sky-100 via-white to-transparent blur-3xl" />
      <div className="absolute inset-x-0 bottom-[-30%] h-[60vh] rounded-[50%] bg-gradient-to-t from-indigo-100 via-white to-transparent blur-3xl" />

      <div className="relative flex flex-col items-center gap-10">
        <span className="rounded-full border border-white/60 bg-white/70 px-6 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 shadow-[0_12px_30px_-18px_rgba(148,163,184,0.7)] backdrop-blur">
          Since 1986
        </span>
        <EnchanterLogo />
        <div className="flex flex-wrap justify-center gap-4 text-xs font-medium uppercase tracking-[0.28em] text-slate-400">
          <span>Wonder</span>
          <span>Curiosity</span>
          <span>Friendship</span>
        </div>
      </div>
    </div>
  );
}
