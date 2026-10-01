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

/* =========================================================
   STANDARD CARD COLORS
========================================================= */

const standardUI: Record<
  string,
  {
    bg: string;
    iconBg: string;
    border: string;
    icon: string;
    text: string;
    badge: string;
  }
> = {
  "standard-1": {
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    border: "hover:border-blue-300",
    icon: "🎓",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },

  "standard-2": {
    bg: "bg-violet-50",
    iconBg: "bg-violet-100",
    border: "hover:border-violet-300",
    icon: "🎒",
    text: "text-violet-600",
    badge: "bg-violet-100 text-violet-700",
  },

  "standard-3": {
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    border: "hover:border-emerald-300",
    icon: "📚",
    text: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },

  "standard-4": {
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    border: "hover:border-amber-300",
    icon: "✏️",
    text: "text-amber-600",
    badge: "bg-amber-100 text-amber-700",
  },

  "standard-5": {
    bg: "bg-rose-50",
    iconBg: "bg-rose-100",
    border: "hover:border-rose-300",
    icon: "🧠",
    text: "text-rose-600",
    badge: "bg-rose-100 text-rose-700",
  },

  "standard-6": {
    bg: "bg-cyan-50",
    iconBg: "bg-cyan-100",
    border: "hover:border-cyan-300",
    icon: "🔬",
    text: "text-cyan-600",
    badge: "bg-cyan-100 text-cyan-700",
  },

  "standard-7": {
    bg: "bg-indigo-50",
    iconBg: "bg-indigo-100",
    border: "hover:border-indigo-300",
    icon: "🧮",
    text: "text-indigo-600",
    badge: "bg-indigo-100 text-indigo-700",
  },

  "standard-8": {
    bg: "bg-orange-50",
    iconBg: "bg-orange-100",
    border: "hover:border-orange-300",
    icon: "🚀",
    text: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
  },
};

export default function StandardCard({
  standard,
}: StandardCardProps) {
  const totalGames = standard.subjects.reduce(
    (count, subject) =>
      count + subject.games.length,
    0
  );

  const ui =
    standardUI[standard.slug] ??
    {
      bg: "bg-slate-50",
      iconBg: "bg-slate-100",
      border: "hover:border-slate-300",
      icon: "🎓",
      text: "text-slate-600",
      badge: "bg-slate-100 text-slate-700",
    };

  return (
    <Link
      href={`/games/${standard.slug}`}
      className="group block h-full"
    >
      <article
        className={`
          relative
          flex
          h-full
          min-h-[250px]
          flex-col
          overflow-hidden
          rounded-3xl
          border
          border-slate-200
          ${ui.bg}
          p-5
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-xl
          ${ui.border}
          sm:p-6
        `}
      >

        {/* =================================================
            DECORATIVE CIRCLE
        ================================================= */}

        <div
          className="
            pointer-events-none
            absolute
            -right-10
            -top-10
            h-28
            w-28
            rounded-full
            bg-white/60
            transition-transform
            duration-500
            group-hover:scale-[1.6]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-12
            -left-10
            h-24
            w-24
            rounded-full
            bg-white/40
          "
        />

        <div className="relative">

          {/* =================================================
              ICON
          ================================================= */}

          <div
            className={`
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              ${ui.iconBg}
              text-3xl
              shadow-sm
              transition-all
              duration-300
              group-hover:scale-110
              group-hover:rotate-3
              sm:h-16
              sm:w-16
              sm:text-4xl
            `}
          >
            {ui.icon}
          </div>

          {/* =================================================
              TITLE
          ================================================= */}

          <h3 className="mt-4 text-xl font-black text-slate-900">
            {standard.title}
          </h3>

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <p className="mt-1.5 text-sm leading-6 text-slate-600">
            {standard.title} માટેની રસપ્રદ શૈક્ષણિક રમતો.
          </p>

          {/* =================================================
              STATS
          ================================================= */}

          <div className="mt-4 flex gap-2">

            {/* Subjects */}

            <div className="rounded-xl bg-white/80 px-3 py-2 shadow-sm">

              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                વિષયો
              </p>

              <p className="mt-0.5 text-sm font-black text-slate-800">
                {standard.subjects.length}
              </p>

            </div>

            {/* Games */}

            <div
              className={`
                rounded-xl
                px-3
                py-2
                shadow-sm
                ${ui.badge}
              `}
            >

              <p className="text-[10px] font-semibold uppercase tracking-wide opacity-70">
                રમતો
              </p>

              <p className="mt-0.5 text-sm font-black">
                {totalGames}
              </p>

            </div>

          </div>

        </div>

        {/* =================================================
            ACTION
        ================================================= */}

        <div className="relative mt-auto flex items-center justify-between pt-5">

          <span
            className={`
              text-sm
              font-black
              ${ui.text}
              sm:text-base
            `}
          >
            રમતો જુઓ
          </span>

          <span
            className={`
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              bg-white
              text-base
              font-bold
              shadow-sm
              transition-all
              duration-300
              group-hover:translate-x-1
              ${ui.text}
            `}
          >
            →
          </span>

        </div>

      </article>
    </Link>
  );
}