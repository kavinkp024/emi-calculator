"use client";

type Accent = "accent" | "principal" | "interest" | "total";

const ACCENT_STYLES: Record<Accent, string> = {
  accent: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300",
  principal: "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300",
  interest: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300",
  total: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

interface StatCardProps {
  label: string;
  value: string | null;
  accent?: Accent;
  emphasis?: boolean;
}

const StatCard = ({ label, value, accent = "accent", emphasis = false }: StatCardProps) => {
  return (
    <div
      className={`rounded-xl p-3 sm:p-4 flex flex-col justify-center gap-1 ${ACCENT_STYLES[accent]}`}
    >
      <span className="text-xs sm:text-sm font-medium opacity-80">{label}</span>
      {value !== null ? (
        <span
          className={`font-semibold tracking-tight ${emphasis ? "text-lg sm:text-2xl" : "text-base sm:text-lg"}`}
        >
          {value}
        </span>
      ) : (
        <span className="h-5 sm:h-7 w-20 rounded bg-current opacity-20 animate-pulse" aria-hidden="true" />
      )}
    </div>
  );
};

export default StatCard;
