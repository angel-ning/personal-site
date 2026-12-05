"use client";

import quiz from "./data/lec6-quiz.json";
import { SortQuizView } from "./sort-quiz";

type SetId = keyof typeof quiz;

// ISOM 6200 Lecture 6 drills: evidence quality, provenance, data quality, roles, closure, AI maturity, CA/CM, bias (data/lec6-quiz.json).
export function Lec6SortQuiz({ set = "rrs" }: { set?: SetId }) {
  return <SortQuizView data={quiz[set] ?? quiz.rrs} />;
}
