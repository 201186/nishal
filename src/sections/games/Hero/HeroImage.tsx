
export default function HeroImage() {
  return (
    <div className="relative flex w-full items-center justify-center px-2 py-4 sm:px-4 sm:py-6 lg:py-0">

      {/* Main Card */}
      <div className="relative w-full max-w-sm rounded-3xl border border-purple-100 bg-white p-5 shadow-[0_12px_40px_rgba(124,58,237,0.08)] sm:p-6 lg:max-w-md lg:p-8">

        {/* Top Icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 via-pink-100 to-purple-100 text-4xl shadow-sm sm:h-20 sm:w-20 sm:text-5xl lg:h-24 lg:w-24 lg:text-6xl">
          🎮
        </div>

        <h3 className="mt-5 text-center text-xl font-extrabold text-slate-900 sm:mt-6 lg:text-2xl">
          રમત દ્વારા શીખો
        </h3>

        <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-7 text-slate-600 lg:text-base">
          ગુજરાતી, ગણિત, અંગ્રેજી, વિજ્ઞાન અને અન્ય વિષયો માટેની
          ઇન્ટરએક્ટિવ શૈક્ષણિક રમતો દ્વારા મજા સાથે શીખો.
        </p>

        {/* Learning Categories */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7">

          <div className="rounded-2xl border border-purple-100 bg-purple-50/80 p-3 text-center transition-colors duration-200 hover:bg-purple-100 sm:p-4">
            <div className="text-2xl sm:text-3xl">🧠</div>
            <p className="mt-2 text-xs font-bold text-purple-800 sm:text-sm">
              બુદ્ધિ રમતો
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/80 p-3 text-center transition-colors duration-200 hover:bg-emerald-100 sm:p-4">
            <div className="text-2xl sm:text-3xl">📚</div>
            <p className="mt-2 text-xs font-bold text-emerald-800 sm:text-sm">
              શીખવાની રમતો
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-orange-50/80 p-3 text-center transition-colors duration-200 hover:bg-orange-100 sm:p-4">
            <div className="text-2xl sm:text-3xl">➕</div>
            <p className="mt-2 text-xs font-bold text-orange-800 sm:text-sm">
              ગણિત
            </p>
          </div>

          <div className="rounded-2xl border border-pink-100 bg-pink-50/80 p-3 text-center transition-colors duration-200 hover:bg-pink-100 sm:p-4">
            <div className="text-2xl sm:text-3xl">🔤</div>
            <p className="mt-2 text-xs font-bold text-pink-800 sm:text-sm">
              ભાષા
            </p>
          </div>

        </div>

        {/* Bottom Label */}
        <div className="mt-5 rounded-xl border border-purple-100 bg-gradient-to-r from-purple-50 to-orange-50 px-3 py-3 text-center sm:mt-6">
          <p className="text-xs font-bold text-purple-700 sm:text-sm">
            રમો • શીખો • આગળ વધો ⭐
          </p>
        </div>

      </div>
    </div>
  );
}
