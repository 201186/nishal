const stats = [
  {
    value: "1–8",
    label: "ધોરણો",
    icon: "🎓",
    card: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-100",
    valueColor: "text-blue-600",
  },
  {
    value: "રમતો",
    label: "રમત દ્વારા શીખવું",
    icon: "🎮",
    card: "bg-violet-50 border-violet-100",
    iconBg: "bg-violet-100",
    valueColor: "text-violet-600",
  },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`
            group
            rounded-2xl
            border
            ${stat.card}
            p-4
            shadow-sm
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-md
            sm:p-5
          `}
        >
          <div
            className={`
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              ${stat.iconBg}
              text-xl
              transition-transform
              duration-300
              group-hover:scale-110
            `}
          >
            {stat.icon}
          </div>

          <h3
            className={`
              mt-3
              text-xl
              font-black
              ${stat.valueColor}
              sm:text-2xl
            `}
          >
            {stat.value}
          </h3>

          <p className="mt-1 text-xs font-medium leading-5 text-slate-600 sm:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}