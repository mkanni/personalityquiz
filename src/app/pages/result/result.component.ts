import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuizService } from '../../services/quiz.service';
import { QuizResult } from '../../models/question.model';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ResultCardComponent } from '../../components/result-card/result-card.component';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule, NavbarComponent, ResultCardComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <app-navbar></app-navbar>

      <!-- Results container -->
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" @fadeInScale>
        <!-- Result card -->
        <app-result-card
          *ngIf="result"
          [personality]="result.fruit"
          [percentage]="result.percentage"
        ></app-result-card>

        <!-- Score breakdown -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <div
            class="bg-red-100 rounded-xl p-6 text-center border-2 border-red-300"
            @slideUp
            :style="{ '--animation-delay': '0.1s' }"
          >
            <div class="text-4xl mb-2">🍎</div>
            <div class="text-3xl font-bold text-red-600">{{ result!.scores['apple'] || 0 }}</div>
            <div class="text-sm text-red-700">Apple</div>
          </div>

          <div
            class="bg-yellow-100 rounded-xl p-6 text-center border-2 border-yellow-300"
            @slideUp
            :style="{ '--animation-delay': '0.2s' }"
          >
            <div class="text-4xl mb-2">🍌</div>
            <div class="text-3xl font-bold text-yellow-600">{{ result!.scores['banana'] || 0 }}</div>
            <div class="text-sm text-yellow-700">Banana</div>
          </div>

          <div
            class="bg-purple-100 rounded-xl p-6 text-center border-2 border-purple-300"
            @slideUp
            :style="{ '--animation-delay': '0.3s' }"
          >
            <div class="text-4xl mb-2">🍇</div>
            <div class="text-3xl font-bold text-purple-600">{{ result!.scores['grapes'] || 0 }}</div>
            <div class="text-sm text-purple-700">Grapes</div>
          </div>

          <div
            class="bg-orange-100 rounded-xl p-6 text-center border-2 border-orange-300"
            @slideUp
            :style="{ '--animation-delay': '0.4s' }"
          >
            <div class="text-4xl mb-2">🍊</div>
            <div class="text-3xl font-bold text-orange-600">{{ result!.scores['orange'] || 0 }}</div>
            <div class="text-sm text-orange-700">Orange</div>
          </div>
        </div>

        <!-- Action buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <button
            (click)="restartQuiz()"
            class="px-8 py-3 font-bold rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            🔄 Take Quiz Again
          </button>

          <button
            (click)="shareResult()"
            class="px-8 py-3 font-bold rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            📤 Share Result
          </button>

          <button
            (click)="goHome()"
            class="px-8 py-3 font-bold rounded-lg bg-gray-600 text-white hover:bg-gray-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            🏠 Home
          </button>
        </div>

        <!-- Share notification -->
        <div
          *ngIf="showShareMessage"
          class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animation-slide-in"
        >
          ✅ Result copied to clipboard!
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    [style.--animation-delay='0.1s'] {
      animation-delay: 0.1s;
    }

    [style.--animation-delay='0.2s'] {
      animation-delay: 0.2s;
    }

    [style.--animation-delay='0.3s'] {
      animation-delay: 0.3s;
    }

    [style.--animation-delay='0.4s'] {
      animation-delay: 0.4s;
    }

    .animation-slide-in {
      animation: slideUp 0.3s ease-out;
    }
  `],
  animations: [
    trigger('fadeInScale', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ]),
    trigger('slideUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class ResultComponent implements OnInit {
  result: QuizResult | null = null;
  showShareMessage = false;

  constructor(
    private quizService: QuizService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.quizService.quizCompleted()) {
      this.result = this.quizService.calculateResult();
    } else {
      // Redirect to home if quiz hasn't been completed
      this.router.navigate(['/']);
    }
  }

  restartQuiz(): void {
    this.quizService.resetQuiz();
    this.router.navigate(['/quiz']);
  }

  goHome(): void {
    this.quizService.resetQuiz();
    this.router.navigate(['/']);
  }

  shareResult(): void {
    if (!this.result) return;

    const text = `I'm a ${this.result.fruit.name} personality (${this.result.percentage}% match)! 🎯 Take the Fruit Personality Quiz to discover your fruit: `;
    const url = window.location.origin;

    const shareText = `${text}${url}`;

    // Copy to clipboard
    navigator.clipboard.writeText(shareText).then(() => {
      this.showShareMessage = true;
      setTimeout(() => {
        this.showShareMessage = false;
      }, 3000);
    });
  }
}
