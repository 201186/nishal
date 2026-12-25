
const stats = [
  {
    value: "1–8",
    label: "ધોરણો",
    icon: "🎓",
    card: "border-orange-200 bg-gradient-to-br from-orange-50 to-white",
    iconBg: "bg-orange-100",
    valueColor: "text-orange-600",
  },
  {
    value: "રમતો",
    label: "રમત દ્વારા શીખવું",
    icon: "🎮",
    card: "border-purple-200 bg-gradient-to-br from-purple-50 to-white",
    iconBg: "bg-purple-100",
    valueColor: "text-purple-600",
  },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`
            group rounded-2xl border ${stat.card}
            p-3 shadow-sm
            transition-[border-color,box-shadow]
            duration-200 hover:shadow-md
            sm:p-5
          `}
        >
          <div
            className={`
              flex h-10 w-10 items-center justify-center
              rounded-xl ${stat.iconBg} text-xl
              sm:h-11 sm:w-11
            `}
          >
            {stat.icon}
          </div>

          <h3
            className={`
              mt-3 text-lg font-extrabold
              ${stat.valueColor} sm:text-2xl
            `}
          >
            {stat.value}
          </h3>

          <p className="mt-1 text-xs font-semibold leading-5 text-slate-600 sm:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
