export interface Assessment {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  questions: Question[];
  resultLogic: Result;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
}

export type OptionValue = 1 | 2 | 3;

export interface Option {
  label: string;
  value: OptionValue;
}

interface ResultType<T extends "score_range"> {
  type: T;
}

export interface ScoreRangeLogic extends ResultType<"score_range"> {
  ranges: {
    min: number;
    max: number;
    label: string;
    description: string;
  }[];
}

export type Result = ScoreRangeLogic;
