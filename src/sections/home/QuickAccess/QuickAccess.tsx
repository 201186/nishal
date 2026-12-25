
import Container from "@/components/ui/Container";
import QuickAccessCard from "./QuickAccessCard";
import { quickAccessItems } from "./data";

export default function QuickAccess() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAFBF2] via-[#F2FBF5] to-[#FFF8ED] py-12 sm:py-16 lg:py-20 2xl:py-24">
      <Container>
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm sm:text-sm">
            Quick Access
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:mt-5 sm:text-3xl lg:text-4xl">
            નિશાળ પર શું મળશે?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
            શીખવા, પ્રેક્ટિસ કરવા અને ઉપયોગી શૈક્ષણિક સામગ્રી મેળવવા માટે
            નિશાળની વિવિધ સુવિધાઓનો ઉપયોગ કરો.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {quickAccessItems.map((item) => (
            <QuickAccessCard key={item.title} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
