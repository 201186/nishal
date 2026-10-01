import Container from "@/components/ui/Container";
import StandardCard from "./StandardCard";
import { standards } from "./data";

export default function Standards() {
  return (
    <section
  id="standards"
  className="py-20 lg:py-24"
>
      <Container>
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            ધોરણ 1 થી 8
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            તમારું ધોરણ પસંદ કરો
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            તમારા ધોરણ માટે ઉપલબ્ધ શૈક્ષણિક સામગ્રી, વિષયો અને Learning
            Activities જોવા માટે ધોરણ પસંદ કરો.
          </p>
        </div>

        {/* Standard Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((standard) => (
            <StandardCard
              key={standard.id}
              {...standard}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}