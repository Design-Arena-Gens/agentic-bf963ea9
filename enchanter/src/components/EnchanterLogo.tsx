import { cn } from "@/lib/utils";

const starPoints = "50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35";

const twinkles = [
  { size: 10, top: "12%", left: "16%", delay: "0s" },
  { size: 8, top: "28%", left: "82%", delay: "0.4s" },
  { size: 14, top: "74%", left: "78%", delay: "0.1s" },
  { size: 11, top: "66%", left: "20%", delay: "0.3s" },
];

export function EnchanterLogo({ className = "" }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[540px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#E0F2FE] via-white to-[#F3E8FF] p-10 shadow-[0_32px_120px_-45px_rgba(59,130,246,0.45)] outline outline-1 outline-white/60",
        "after:absolute after:-right-24 after:-top-24 after:h-64 after:w-64 after:rounded-full after:bg-gradient-to-br after:from-[#FDE68A]/70 after:to-[#F5D0FE]/70 after:blur-3xl after:content-['']",
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 flex justify-center">
        <div className="h-[120px] w-[320px] rounded-full bg-white/70 blur-3xl" />
      </div>

      {twinkles.map((spark, index) => (
        <span
          key={`spark-${index}`}
          style={{
            width: spark.size,
            height: spark.size,
            top: spark.top,
            left: spark.left,
            animationDelay: spark.delay,
          }}
          className="absolute twinkle"
        />
      ))}

      <div className="relative mx-auto flex w-full flex-col items-center gap-6 text-sky-900">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-radial from-[#F1F5F9] via-white to-transparent" />
          <svg
            viewBox="0 0 160 160"
            role="img"
            aria-label="Enchanter crest"
            className="relative h-full w-full drop-shadow-[0_32px_35px_rgba(59,130,246,0.35)]"
          >
            <defs>
              <radialGradient id="wand-glow" cx="50%" cy="35%" r="55%">
                <stop offset="0%" stopColor="#BFDBFE" />
                <stop offset="45%" stopColor="#93C5FD" />
                <stop offset="100%" stopColor="#7C3AED" />
              </radialGradient>
              <linearGradient id="cap-gradient" x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
              <radialGradient id="spark-core" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#F9A8D4" />
                <stop offset="100%" stopColor="#FDE68A" />
              </radialGradient>
            </defs>
            <circle cx="80" cy="80" r="68" fill="url(#wand-glow)" opacity="0.92" />
            <path
              d="M118 54c-8 0-14.5-6.5-14.5-14.5S110 25 118 25s14.5 6.5 14.5 14.5S126 54 118 54z"
              fill="url(#cap-gradient)"
            />
            <rect
              x="109"
              y="54"
              width="18"
              height="52"
              rx="9"
              fill="#1D4ED8"
              transform="rotate(35 118 80)"
            />
            <rect
              x="72"
              y="83"
              width="14"
              height="54"
              rx="7"
              fill="#FACC15"
              transform="rotate(-35 79 110)"
            />
            <polygon
              points={starPoints}
              fill="url(#spark-core)"
              transform="translate(20 18) scale(0.8) rotate(-12 50 50)"
            />
            <polygon
              points={starPoints}
              fill="#FDE047"
              opacity="0.85"
              transform="translate(86 92) scale(0.45) rotate(24 50 50)"
            />
            <polygon
              points={starPoints}
              fill="#F8F9FA"
              opacity="0.7"
              transform="translate(102 36) scale(0.32) rotate(-8 50 50)"
            />
            <path
              d="M35 112c10-16 24-26 44-26 10 0 24 6 34 16"
              stroke="#0EA5E9"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M38 84c4-18 18-32 40-32 20 0 38 10 48 28"
              stroke="#7C3AED"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="10 14"
              fill="none"
              opacity="0.8"
            />
          </svg>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Enchanter
          </h1>
          <span className="mt-1 text-lg font-medium uppercase tracking-[0.35em] text-slate-600">
            Primary School
          </span>
        </div>

        <p className="max-w-[360px] text-sm text-slate-600">
          Inspiring young minds with curiosity, kindness, and a sprinkle of
          everyday magic.
        </p>
      </div>
    </div>
  );
}
