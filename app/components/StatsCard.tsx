type Props = { label: string; value: string; icon: string; accent?: string };

export default function StatsCard({ label, value, icon, accent = "sky" }: Props) {
  const accents: Record<string, string> = {
    sky: "from-sky-300 to-sky-500",
    leaf: "from-emerald-300 to-emerald-500",
    sun: "from-amber-300 to-orange-400",
    pink: "from-pink-300 to-rose-400",
  };
  return (
    <div className="relative glass p-5">
      <div className="flex items-center gap-3">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accents[accent]} shadow-soft flex items-center justify-center text-xl`}
        >
          {icon}
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-aero-deep/60">
            {label}
          </p>
          <p className="text-xl font-bold text-aero-deep">{value}</p>
        </div>
      </div>
    </div>
  );
}
