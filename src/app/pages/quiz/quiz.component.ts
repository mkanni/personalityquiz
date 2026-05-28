import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuizService } from '../../services/quiz.service';
import { Question } from '../../models/question.model';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ProgressBarComponent } from '../../components/progress-bar/progress-bar.component';
import { QuestionCardComponent } from '../../components/question-card/question-card.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    ProgressBarComponent,
    QuestionCardComponent
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <app-navbar></app-navbar>

      <!-- Main quiz container -->
      <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8" @fadeIn>
        <!-- Progress bar -->
        <div class="mb-8">
          <app-progress-bar [progress]="progressPercentage"></app-progress-bar>
        </div>

        <!-- Question card -->
        <div *ngIf="currentQuestion" class="mb-8">
          <app-question-card
            [question]="currentQuestion"
            [questionNumber]="currentQuestionIndex() + 1"
            [totalQuestions]="totalQuestions"
            [selectedFruit]="selectedFruit"
            (optionSelected)="onOptionSelected($event)"
          ></app-question-card>
        </div>

        <!-- Navigation buttons -->
        <div class="flex justify-between gap-4 mt-8">
          <button
            (click)="previousQuestion()"
            [disabled]="currentQuestionIndex() === 0"
            class="flex-1 px-6 py-3 font-bold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            [ngClass]="{
              'bg-gray-300 text-gray-600 hover:bg-gray-400': currentQuestionIndex() === 0,
              'bg-purple-600 text-white hover:bg-purple-700 transform hover:scale-105': currentQuestionIndex() > 0
            }"
          >
            ← Previous
          </button>

          <button
            *ngIf="!isLastQuestion()"
            (click)="nextQuestion()"
            [disabled]="!selectedFruit"
            class="flex-1 px-6 py-3 font-bold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            [ngClass]="{
              'bg-gray-300 text-gray-600 cursor-not-allowed': !selectedFruit,
              'bg-purple-600 text-white hover:bg-purple-700 transform hover:scale-105': selectedFruit
            }"
          >
            Next →
          </button>

          <button
            *ngIf="isLastQuestion()"
            (click)="submitQuiz()"
            [disabled]="!selectedFruit"
            class="flex-1 px-6 py-3 font-bold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            [ngClass]="{
              'bg-gray-300 text-gray-600 cursor-not-allowed': !selectedFruit,
              'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 transform hover:scale-105': selectedFruit
            }"
          >
            🎉 See Results
          </button>
        </div>

        <!-- Question counter -->
        <div class="text-center mt-6 text-gray-600">
          {{ currentQuestionIndex() + 1 }} / {{ totalQuestions }} questions answered
        </div>
      </div>
    </div>
  `,
  styles: [],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-in', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class QuizComponent implements OnInit, OnDestroy {
  currentQuestion: Question | null = null;
  selectedFruit: string | null = null;
  totalQuestions: number = 0;
  progressPercentage: number = 0;

  private destroy$ = new Subject<void>();

  constructor(
    private quizService: QuizService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if quiz was already started, if not start it
    if (!this.quizService.quizStarted()) {
      this.quizService.startQuiz();
    }

    // Subscribe to question updates
    this.quizService.questions$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.updateQuestion();
      });

    // Update when current question index changes
    this.updateQuestion();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  currentQuestionIndex = this.quizService.currentQuestionIndex;

  private updateQuestion(): void {
    this.currentQuestion = this.quizService.getCurrentQuestion();
    this.totalQuestions = this.quizService.getTotalQuestions();
    this.progressPercentage = this.quizService.getProgressPercentage();
    this.selectedFruit = this.quizService.getAnswerForQuestion(
      this.currentQuestion?.id || 0
    );
  }

  onOptionSelected(fruit: string): void {
    this.quizService.submitAnswer(fruit);
    this.selectedFruit = fruit;
  }

  isLastQuestion(): boolean {
    return (
      this.currentQuestionIndex() === this.totalQuestions - 1
    );
  }

  nextQuestion(): void {
    this.quizService.nextQuestion();
    this.updateQuestion();
  }

  previousQuestion(): void {
    this.quizService.previousQuestion();
    this.updateQuestion();
  }

  submitQuiz(): void {
    if (this.quizService.areAllAnswered()) {
      this.quizService.completeQuiz();
      this.router.navigate(['/result']);
    }
  }
}
