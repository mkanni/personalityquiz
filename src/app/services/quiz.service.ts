import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Question, FruitPersonality, QuizResult, AnswerEntry } from '../models/question.model';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
  // Signals for state management
  currentQuestionIndex = signal(0);
  answers = signal<AnswerEntry[]>([]);
  quizStarted = signal(false);
  quizCompleted = signal(false);

  private questionsSubject = new BehaviorSubject<Question[]>([]);
  questions$ = this.questionsSubject.asObservable();

  private fruitPersonalities: Record<string, FruitPersonality> = {
    apple: {
      name: 'Apple',
      emoji: '🍎',
      title: 'The Leader',
      description: 'You are confident, organized, and naturally take charge. Like a red apple, you stand out with your boldness and clarity of purpose. You excel at setting goals and inspiring others to follow.',
      strengths: ['Leadership', 'Decisiveness', 'Organization', 'Reliability', 'Confidence'],
      weaknesses: ['Can be too controlling', 'Difficulty delegating', 'Perfectionism', 'Over-critical'],
      quote: '"A leader is one who knows the way, goes the way, and shows the way." - John C. Maxwell',
      bgColor: 'from-red-50 to-red-100',
      accentColor: 'bg-red-500'
    },
    banana: {
      name: 'Banana',
      emoji: '🍌',
      title: 'The Social Butterfly',
      description: 'You bring sunshine and laughter wherever you go. Your friendly nature and relaxed approach to life make you a beloved friend and colleague. You have an amazing ability to make others feel comfortable and happy.',
      strengths: ['Humor', 'Friendliness', 'Social skills', 'Adaptability', 'Optimism'],
      weaknesses: ['Can lack focus', 'Avoids serious topics', 'Difficulty with structure', 'May be seen as superficial'],
      quote: '"Life is like riding a bicycle. To keep your balance, you must keep moving." - Albert Einstein',
      bgColor: 'from-yellow-50 to-yellow-100',
      accentColor: 'bg-yellow-400'
    },
    grapes: {
      name: 'Grapes',
      emoji: '🍇',
      title: 'The Thoughtful Creator',
      description: 'You are creative, emotional, and deeply thoughtful. Like a cluster of grapes, you appreciate the collective beauty and work well in groups of like-minded individuals. Your artistic soul and emotional intelligence make you unique.',
      strengths: ['Creativity', 'Emotional intelligence', 'Thoughtfulness', 'Artistic ability', 'Empathy'],
      weaknesses: ['Can be overly sensitive', 'Difficulty with practical matters', 'Indecisiveness', 'Tendency to overthink'],
      quote: '"Creativity is intelligence having fun." - Albert Einstein',
      bgColor: 'from-purple-50 to-purple-100',
      accentColor: 'bg-purple-500'
    },
    orange: {
      name: 'Orange',
      emoji: '🍊',
      title: 'The Adventurer',
      description: 'You are energetic, bold, and crave adventure. Your adventurous spirit and curiosity drive you to explore new horizons and embrace challenges head-on. You live for the thrill of discovery and growth.',
      strengths: ['Courage', 'Adventurousness', 'Energy', 'Resilience', 'Optimism'],
      weaknesses: ['Can be impulsive', 'Difficulty staying focused', 'Restlessness', 'Risk-taking without planning'],
      quote: '"Adventure is worthwhile in itself." - Amelia Earhart',
      bgColor: 'from-orange-50 to-orange-100',
      accentColor: 'bg-orange-500'
    }
  };

  constructor(private http: HttpClient) {
    this.loadQuestions();
  }

  /**
   * Load questions from JSON file
   */
  private loadQuestions(): void {
    this.http.get<{ questions: Question[] }>('/assets/questions.json').subscribe({
      next: (data) => {
        this.questionsSubject.next(data.questions);
      },
      error: (error) => {
        console.error('Error loading questions:', error);
      }
    });
  }

  /**
   * Get all questions
   */
  getQuestions(): Observable<Question[]> {
    return this.questions$;
  }

  /**
   * Get current question
   */
  getCurrentQuestion(): Question | null {
    const questions = this.questionsSubject.value;
    return questions[this.currentQuestionIndex()] || null;
  }

  /**
   * Submit answer for current question
   */
  submitAnswer(fruit: string): void {
    const question = this.getCurrentQuestion();
    if (!question) return;

    // Check if answer already exists and update it, or add new
    const existingIndex = this.answers().findIndex(a => a.questionId === question.id);
    if (existingIndex >= 0) {
      const updated = [...this.answers()];
      updated[existingIndex] = { questionId: question.id, selectedFruit: fruit };
      this.answers.set(updated);
    } else {
      this.answers.set([...this.answers(), { questionId: question.id, selectedFruit: fruit }]);
    }
  }

  /**
   * Get answer for specific question
   */
  getAnswerForQuestion(questionId: number): string | null {
    const answer = this.answers().find(a => a.questionId === questionId);
    return answer?.selectedFruit || null;
  }

  /**
   * Move to next question
   */
  nextQuestion(): void {
    const questions = this.questionsSubject.value;
    if (this.currentQuestionIndex() < questions.length - 1) {
      this.currentQuestionIndex.set(this.currentQuestionIndex() + 1);
    }
  }

  /**
   * Move to previous question
   */
  previousQuestion(): void {
    if (this.currentQuestionIndex() > 0) {
      this.currentQuestionIndex.set(this.currentQuestionIndex() - 1);
    }
  }

  /**
   * Check if all questions are answered
   */
  areAllAnswered(): boolean {
    return this.answers().length === this.questionsSubject.value.length;
  }

  /**
   * Calculate quiz results
   */
  calculateResult(): QuizResult {
    const scores: Record<string, number> = {
      apple: 0,
      banana: 0,
      grapes: 0,
      orange: 0
    };

    // Calculate scores
    this.answers().forEach(answer => {
      scores[answer.selectedFruit]++;
    });

    // Find the fruit with highest score
    const maxScore = Math.max(scores['apple'], scores['banana'], scores['grapes'], scores['orange']);
    let dominantFruit = 'apple';
    for (const [fruit, score] of Object.entries(scores)) {
      if (score === maxScore) {
        dominantFruit = fruit;
        break;
      }
    }

    // Calculate percentage (highest score as percentage of total questions)
    const totalQuestions = this.questionsSubject.value.length;
    const percentage = Math.round((maxScore / totalQuestions) * 100);

    return {
      fruit: this.fruitPersonalities[dominantFruit],
      scores,
      percentage
    };
  }

  /**
   * Get fruit personality by name
   */
  getFruitPersonality(fruit: string): FruitPersonality {
    return this.fruitPersonalities[fruit.toLowerCase()] || this.fruitPersonalities['apple'];
  }

  /**
   * Start a new quiz
   */
  startQuiz(): void {
    this.currentQuestionIndex.set(0);
    this.answers.set([]);
    this.quizStarted.set(true);
    this.quizCompleted.set(false);
  }

  /**
   * Complete the quiz
   */
  completeQuiz(): void {
    this.quizCompleted.set(true);
  }

  /**
   * Reset quiz state
   */
  resetQuiz(): void {
    this.currentQuestionIndex.set(0);
    this.answers.set([]);
    this.quizStarted.set(false);
    this.quizCompleted.set(false);
  }

  /**
   * Get total number of questions
   */
  getTotalQuestions(): number {
    return this.questionsSubject.value.length;
  }

  /**
   * Get progress percentage
   */
  getProgressPercentage(): number {
    const total = this.getTotalQuestions();
    return total > 0 ? Math.round(((this.currentQuestionIndex() + 1) / total) * 100) : 0;
  }
}
