import { standard1GujaratiGamesContent } from "./standard-1/gujarati";
import { standard1MathsGamesContent } from "./standard-1/maths";
import { standard1EnglishGamesContent } from "./standard-1/english";

export type GamePageContent = {
  standard: string;
  subject: string;
  seoTitle: string;
  seoDescription: string;
  seoContent: string;
  benefits: string[];
};

export const gameContent: GamePageContent[] = [
  standard1GujaratiGamesContent,
  standard1MathsGamesContent,
  standard1EnglishGamesContent,
];