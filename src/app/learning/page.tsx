import Link from "next/link";
import { learningData } from "@/sections/learning/data/learningData";

const standardStyles = [
  {
    icon: "🌱",
    card: "bg-emerald-50 border-emerald-100",
    iconBg: "bg-emerald-100",
    text: "text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: "✏️",
    card: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-100",
    text: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    icon: "📖",
    card: "bg-amber-50 border-amber-100",
    iconBg: "bg-amber-100",
    text: "text-amber-600",
    badge: "bg-amber-100 text-amber-700",
  },
  {
    icon: "🎨",
    card: "bg-pink-50 border-pink-100",
    iconBg: "bg-pink-100",
    text: "text-pink-600",
    badge: "bg-pink-100 text-pink-700",
  },
  {
    icon: "💡",
    card: "bg-violet-50 border-violet-100",
    iconBg: "bg-violet-100",
    text: "text-violet-600",
    badge: "bg-violet-100 text-violet-700",
  },
  {
    icon: "🔬",
    card: "bg-cyan-50 border-cyan-100",
    iconBg: "bg-cyan-100",
    text: "text-cyan-600",
    badge: "bg-cyan-100 text-cyan-700",
  },
  {
    icon: "🚀",
    card: "bg-orange-50 border-orange-100",
    iconBg: "bg-orange-100",
    text: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
  },
  {
    icon: "🏆",
    card: "bg-rose-50 border-rose-100",
    iconBg: "bg-rose-100",
    text: "text-rose-600",
    badge: "bg-rose-100 text-rose-700",
  },
];

export default function LearningPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50">

      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 top-80 h-80 w-80 rounded-full bg-violet-100/50 blur-3xl" />

      <section className="relative py-10 sm:py-12 lg:py-16">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* =================================================
              HEADER
          ================================================= */}

          <header className="mx-auto mb-9 max-w-3xl text-center sm:mb-11 lg:mb-12">

            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700 shadow-sm sm:text-sm">
              <span>📚</span>
              <span>નિશાળ Learning</span>
            </div>

            {/* Heading */}

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              ધોરણ પસંદ કરો
            </h1>

            {/* Description */}

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              ધોરણ 1 થી 8 માટે વિષયવાર શૈક્ષણિક સામગ્રી,
              પ્રવૃત્તિઓ અને ઉપયોગી learning resources.
            </p>

            {/* Highlights */}

            <div className="mt-5 flex flex-wrap justify-center gap-2">

              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                📚 ધોરણ 1–8
              </span>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                📝 વિષયવાર સામગ્રી
              </span>

              <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                ⭐ સરળ અભ્યાસ
              </span>

            </div>

          </header>

          {/* =================================================
              STANDARD CARDS
          ================================================= */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">

            {learningData.map((standard, index) => {

              const style =
                standardStyles[index] ??
                standardStyles[0];

              return (
                <Link
                  key={standard.id}
                  href={`/learning/${standard.id}`}
                  className="group block h-full"
                >

                  <article
                    className={`
                      relative
                      flex
                      min-h-[255px]
                      h-full
                      flex-col
                      overflow-hidden
                      rounded-3xl
                      border
                      ${style.card}
                      p-5
                      shadow-sm
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:shadow-xl
                      sm:p-6
                    `}
                  >

                    {/* Decorative circle */}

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

                      {/* Icon */}

                      <div
                        className={`
                          flex
                          h-14
                          w-14
                          items-center
                          justify-center
                          rounded-2xl
                          ${style.iconBg}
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
                        {style.icon}
                      </div>

                      {/* Standard */}

                      <h2 className="mt-5 text-xl font-black text-slate-900">
                        {standard.name}
                      </h2>

                      {/* Subjects */}

                      <div className="mt-2 flex items-center gap-2">

                        <span
                          className={`
                            rounded-full
                            px-3
                            py-1
                            text-xs
                            font-bold
                            ${style.badge}
                          `}
                        >
                          📚 વિષયો
                        </span>

                      </div>

                    </div>

                    {/* Bottom Action */}

                    <div className="relative mt-auto flex items-center justify-between pt-6">

                      <span
                        className={`
                          text-sm
                          font-black
                          ${style.text}
                          sm:text-base
                        `}
                      >
                        શીખવાનું શરૂ કરો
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
                          ${style.text}
                        `}
                      >
                        →
                      </span>

                    </div>

                  </article>

                </Link>
              );
            })}

          </div>

        </div>
      </section>

    </main>
  );
}