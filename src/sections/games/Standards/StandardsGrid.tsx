import { gameData } from "@/data/games";

import StandardCard from "./StandardCard";

export default function StandardsGrid() {
  return (
    <div
      className="
        grid
        grid-cols-1
        gap-4
        sm:grid-cols-2
        sm:gap-5
        lg:grid-cols-4
        lg:gap-5
        xl:gap-6
      "
    >
      {gameData.map((standard) => (
        <StandardCard
          key={standard.slug}
          standard={standard}
        />
      ))}
    </div>
  );
}