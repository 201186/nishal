
import Link from "next/link";

interface Subject {
  slug: string;
  title: string;
  games: unknown[];
}

interface Standard {
  slug: string;
  title: string;
  subjects: Subject[];
}

interface StandardCardProps {
  standard: Standard;
}

const standardUI: Record<
  string,
  {
    card: string;
    iconBg: string;
    icon: string;
    text: string;
    badge: string;
    arrowBg: string;
  }
> = {
  "standard-1": {
    card: "from-[#EEF5FF] to-[#E5EEFF] border-blue-200 hover:border-blue-300",
    iconBg: "bg-blue-100",
    icon: "🎓",
    text: "text-blue-700",
    badge: "bg-blue-100 text-blue-700",
    arrowBg: "group-hover:bg-blue-100",
  },
  "standard-2": {
    card: "from-[#F5EEFF] to-[#EDE3FF] border-violet-200 hover:border-violet-300",
    iconBg: "bg-violet-100",
    icon: "🎒",
    text: "text-violet-700",
    badge: "bg-violet-100 text-violet-700",
    arrowBg: "group-hover:bg-violet-100",
  },
  "standard-3": {
    card: "from-[#ECFBF2] to-[#DDF7E8] border-emerald-200 hover:border-emerald-300",
    iconBg: "bg-emerald-100",
    icon: "📚",
    text: "text-emerald-700",
    badge: "bg-emerald-100 text-emerald-700",
    arrowBg: "group-hover:bg-emerald-100",
  },
  "standard-4": {
    card: "from-[#FFF7E9] to-[#FFEED5] border-amber-200 hover:border-amber-300",
    iconBg: "bg-amber-100",
    icon: "✏️",
    text: "text-amber-700",
    badge: "bg-amber-100 text-amber-700",
    arrowBg: "group-hover:bg-amber-100",
  },
  "standard-5": {
    card: "from-[#FFF0F3] to-[#FFE4EA] border-rose-200 hover:border-rose-300",
    iconBg: "bg-rose-100",
    icon: "🧠",
    text: "text-rose-700",
    badge: "bg-rose-100 text-rose-700",
    arrowBg: "group-hover:bg-rose-100",
  },
  "standard-6": {
    card: "from-[#EAF9FC] to-[#DDF3F7] border-cyan-200 hover:border-cyan-300",
    iconBg: "bg-cyan-100",
    icon: "🔬",
    text: "text-cyan-700",
    badge: "bg-cyan-100 text-cyan-700",
    arrowBg: "group-hover:bg-cyan-100",
  },
  "standard-7": {
    card: "from-[#EEF0FF] to-[#E3E7FF] border-indigo-200 hover:border-indigo-300",
    iconBg: "bg-indigo-100",
    icon: "🧮",
    text: "text-indigo-700",
    badge: "bg-indigo-100 text-indigo-700",
    arrowBg: "group-hover:bg-indigo-100",
  },
  "standard-8": {
    card: "from-[#FFF2E9] to-[#FFE8D8] border-orange-200 hover:border-orange-300",
    iconBg: "bg-orange-100",
    icon: "🚀",
    text: "text-orange-700",
    badge: "bg-orange-100 text-orange-700",
    arrowBg: "group-hover:bg-orange-100",
  },
};

export default function StandardCard({
  standard,
}: StandardCardProps) {
  const totalGames = standard.subjects.reduce(
    (count, subject) => count + subject.games.length,
    0
  );

  const ui = standardUI[standard.slug] ?? {
    card: "from-slate-50 to-white border-slate-200 hover:border-slate-300",
    iconBg: "bg-slate-100",
    icon: "🎓",
    text: "text-slate-700",
    badge: "bg-slate-100 text-slate-700",
    arrowBg: "group-hover:bg-slate-100",
  };

  return (
    <Link
      href={`/games/${standard.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 sm:rounded-3xl"
    >
      <article
        className={`
          relative flex h-full min-h-[240px] flex-col
          overflow-hidden rounded-2xl border
          bg-gradient-to-br p-5 shadow-sm
          transition-[border-color,box-shadow]
          duration-200 group-hover:shadow-md
          sm:min-h-[255px] sm:rounded-3xl sm:p-6
          ${ui.card}
        `}
      >
        {/* Icon */}
        <div
          className={`
            flex h-12 w-12 items-center justify-center
            rounded-xl ${ui.iconBg} text-2xl
            sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl
          `}
        >
          {ui.icon}
        </div>

        {/* Title */}
        <h3 className="mt-4 text-lg font-extrabold text-slate-900 sm:mt-5 sm:text-xl">
          {standard.title}
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {standard.title} માટેની રસપ્રદ શૈક્ષણિક રમતો.
        </p>

        {/* Stats */}
        <div className="mt-4 flex flex-wrap gap-3">
          <div className="rounded-xl border border-white/70 bg-white/70 px-3 py-2.5 sm:px-4">
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
              વિષયો
            </p>
            <p className="mt-1 text-base font-extrabold text-slate-800">
              {standard.subjects.length}
            </p>
          </div>

          <div className={`rounded-xl px-3 py-2.5 sm:px-4 ${ui.badge}`}>
            <p className="text-[10px] font-bold uppercase tracking-wide opacity-70">
              રમતો
            </p>
            <p className="mt-1 text-base font-extrabold">
              {totalGames}
            </p>
          </div>
        </div>

        {/* Action */}
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className={`text-sm font-extrabold ${ui.text}`}>
            રમતો જુઓ
          </span>

          <span
            className={`
              flex h-9 w-9 items-center justify-center
              rounded-full bg-white/80 text-lg font-bold
              transition-colors duration-200
              ${ui.text} ${ui.arrowBg}
            `}
            aria-hidden="true"
          >
            →
          </span>
        </div>
      </article>
    </Link>
  );
}
