// Question model for the quiz
export interface Question {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizOption {
  text: string;
  fruit: 'apple' | 'banana' | 'grapes' | 'orange';
}

// Fruit personality model
export interface FruitPersonality {
  name: string;
  emoji: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  quote: string;
  bgColor: string;
  accentColor: string;
}

// Quiz result model
export interface QuizResult {
  fruit: FruitPersonality;
  scores: Record<string, number>;
  percentage: number;
}

// Answer model for tracking user selections
export interface AnswerEntry {
  questionId: number;
  selectedFruit: string;
}
