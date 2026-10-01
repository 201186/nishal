import { standard8MathsContent } from "./standard-8/maths";
import { standard8GujaratiContent } from "./standard-8/gujarati";
import { standard8EnglishContent } from "./standard-8/english";
import { standard8HindiContent } from "./standard-8/hindi";
import { standard8ScienceContent } from "./standard-8/science";
import { standard8SocialScienceContent } from "./standard-8/social-science";
import { standard8SanskritContent } from "./standard-8/sanskrit";

import { standard7MathsContent } from "./standard-7/maths";
import { standard7GujaratiContent } from "./standard-7/gujarati";
import { standard7EnglishContent } from "./standard-7/english";
import { standard7HindiContent } from "./standard-7/hindi";
import { standard7ScienceContent } from "./standard-7/science";
import { standard7SocialScienceContent } from "./standard-7/social-science";
import { standard7SanskritContent } from "./standard-7/sanskrit";

import { standard6MathsContent } from "./standard-6/maths";
import { standard6GujaratiContent } from "./standard-6/gujarati";
import { standard6EnglishContent } from "./standard-6/english";
import { standard6HindiContent } from "./standard-6/hindi";
import { standard6ScienceContent } from "./standard-6/science";
import { standard6SocialScienceContent } from "./standard-6/social-science";
import { standard6SanskritContent } from "./standard-6/sanskrit";

import { standard5GujaratiContent } from "./standard-5/gujarati";
import { standard5MathsContent } from "./standard-5/maths";
import { standard5EnvironmentContent } from "./standard-5/environment";
import { standard5EnglishContent } from "./standard-5/english";
import { standard5HindiContent } from "./standard-5/hindi";

import { standard4GujaratiContent } from "./standard-4/gujarati";
import { standard4MathsContent } from "./standard-4/maths";
import { standard4EnvironmentContent } from "./standard-4/environment";
import { standard4EnglishContent } from "./standard-4/english";
import { standard4HindiContent } from "./standard-4/hindi";

import { standard3GujaratiContent } from "./standard-3/gujarati";
import { standard3MathsContent } from "./standard-3/maths";
import { standard3EnvironmentContent } from "./standard-3/environment";
import { standard3EnglishContent } from "./standard-3/english";


import { standard2GujaratiContent } from "./standard-2/gujarati";
import { standard2MathsContent } from "./standard-2/maths";

import { standard1MathsContent } from "./standard-1/maths";
import { standard1GujaratiContent } from "./standard-1/gujarati";
import { standard1EnglishContent } from "./standard-1/english";
import { standard2EnglishContent } from "./standard-2/english";

/* =========================================================
   CONTENT TYPES
========================================================= */

export type LearningContentSection = {
  heading: string;
  paragraphs?: string[];
  benefits?: string[];
};

export type LearningSubjectContent = {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  sections: LearningContentSection[];
};

/* =========================================================
   LEARNING CONTENT MAP
========================================================= */

export type LearningContentMap = Record<
  string,
  Record<string, LearningSubjectContent>
>;

/* =========================================================
   CONTENT
========================================================= */

export const learningContent: LearningContentMap = {
  /* =======================================================
     STANDARD 8
  ======================================================= */

  "standard-8": {
    maths: standard8MathsContent,
    gujarati: standard8GujaratiContent,
    english: standard8EnglishContent,
    hindi: standard8HindiContent,
    science: standard8ScienceContent,
    "social-science": standard8SocialScienceContent,
    sanskrit: standard8SanskritContent,

  },

  /* =======================================================
     STANDARD 7
  ======================================================= */

  "standard-7": {
    maths: standard7MathsContent,
     gujarati: standard7GujaratiContent,
      english: standard7EnglishContent,
       hindi: standard7HindiContent,
       science: standard7ScienceContent,
       "social-science": standard7SocialScienceContent,
        sanskrit: standard7SanskritContent,
  },

  /* =======================================================
   STANDARD 6
======================================================= */

"standard-6": {
  maths: standard6MathsContent,
  gujarati: standard6GujaratiContent,
  english: standard6EnglishContent,
  hindi: standard6HindiContent,
  science: standard6ScienceContent,
  "social-science": standard6SocialScienceContent,
  sanskrit: standard6SanskritContent,
},

"standard-5": {
  gujarati: standard5GujaratiContent,
  maths: standard5MathsContent,
  environment: standard5EnvironmentContent,
  english: standard5EnglishContent,
  hindi: standard5HindiContent,
},


"standard-4": {
  gujarati: standard4GujaratiContent,
  maths: standard4MathsContent,
  environment: standard4EnvironmentContent,
  english: standard4EnglishContent,
  hindi: standard4HindiContent,
},


"standard-3": {
  gujarati: standard3GujaratiContent,
  maths: standard3MathsContent,
  environment: standard3EnvironmentContent,
  english: standard3EnglishContent,
},

"standard-2": {
  gujarati: standard2GujaratiContent,
  maths: standard2MathsContent,
  english: standard2EnglishContent,
},

"standard-1": {
  gujarati: standard1GujaratiContent,
  maths: standard1MathsContent,
  english: standard1EnglishContent,
},
};