"use client";

import quiz from "./data/final-quiz.json";
import { SortQuizView } from "./sort-quiz";

type SetId = keyof typeof quiz;

// ISOM 6200 final review drills: PDPO DPPs, PCPD framework steps, Kent's three decisions, finding parts, cross-lecture concepts (data/final-quiz.json).
export function FinalSortQuiz({ set = "mix" }: { set?: SetId }) {
  return <SortQuizView data={quiz[set] ?? quiz.mix} />;
}
