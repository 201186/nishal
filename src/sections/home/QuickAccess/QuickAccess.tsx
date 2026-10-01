import Container from "@/components/ui/Container";
import QuickAccessCard from "./QuickAccessCard";
import { quickAccessItems } from "./data";

export default function QuickAccess() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Quick Access
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            નિશાળ પર શું મળશે?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            શીખવા, પ્રેક્ટિસ કરવા અને ઉપયોગી શૈક્ષણિક સામગ્રી મેળવવા માટે
            નિશાળની વિવિધ સુવિધાઓનો ઉપયોગ કરો.
          </p>
        </div>

        {/* Quick Access Cards */}
       <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quickAccessItems.map((item) => (
            <QuickAccessCard
              key={item.title}
              {...item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}