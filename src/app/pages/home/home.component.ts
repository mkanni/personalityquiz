import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <!-- Animated background elements -->
      <div class="absolute top-10 left-10 text-6xl animate-pulse">🍎</div>
      <div class="absolute top-20 right-20 text-5xl animate-pulse animation-delay-1">🍌</div>
      <div class="absolute bottom-20 left-1/4 text-6xl animate-pulse animation-delay-2">🍇</div>
      <div class="absolute bottom-10 right-1/4 text-5xl animate-pulse animation-delay-3">🍊</div>

      <!-- Main content -->
      <div class="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div class="text-center" @fadeInDown>
          <!-- Hero section -->
          <div class="mb-12">
            <h1 class="text-6xl md:text-7xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-6">
              Discover Your Fruit Personality
            </h1>

            <p class="text-xl md:text-2xl text-gray-700 mb-4 max-w-2xl mx-auto leading-relaxed">
              Ever wondered what fruit best represents your personality?
            </p>

            <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12">
              Take our fun and insightful quiz to uncover your unique fruit persona and learn what makes you special.
            </p>
          </div>

          <!-- Features grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div class="text-5xl mb-4">⚡</div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Quick</h3>
              <p class="text-gray-600">Just 15 simple questions</p>
            </div>

            <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div class="text-5xl mb-4">🎯</div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Accurate</h3>
              <p class="text-gray-600">Scientifically designed quiz</p>
            </div>

            <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div class="text-5xl mb-4">🎉</div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Fun</h3>
              <p class="text-gray-600">Discover your fruit match</p>
            </div>
          </div>

          <!-- Start button -->
          <button
            (click)="startQuiz()"
            class="inline-block px-10 py-4 text-xl font-bold text-white bg-gradient-to-r from-purple-600 to-orange-500 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 mb-8"
          >
            🚀 Start Quiz Now
          </button>

          <!-- Fruits showcase -->
          <div class="flex justify-center gap-8 text-6xl">
            <span class="transform hover:scale-125 transition-transform cursor-pointer">🍎</span>
            <span class="transform hover:scale-125 transition-transform cursor-pointer">🍌</span>
            <span class="transform hover:scale-125 transition-transform cursor-pointer">🍇</span>
            <span class="transform hover:scale-125 transition-transform cursor-pointer">🍊</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.8; }
    }

    .animate-pulse {
      animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    .animation-delay-1 {
      animation-delay: 0.5s;
    }

    .animation-delay-2 {
      animation-delay: 1s;
    }

    .animation-delay-3 {
      animation-delay: 1.5s;
    }
  `],
  animations: [
    trigger('fadeInDown', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-30px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class HomeComponent {
  constructor(private router: Router) {}

  startQuiz(): void {
    this.router.navigate(['/quiz']);
  }
}
