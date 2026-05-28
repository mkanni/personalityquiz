import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { FruitPersonality } from '../../models/question.model';

@Component({
  selector: 'app-result-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="w-full max-w-2xl mx-auto"
      @fadeInScale
    >
      <!-- Main Result Card -->
      <div
        class="rounded-3xl shadow-2xl overflow-hidden"
        [ngClass]="'bg-gradient-to-br ' + personality.bgColor"
      >
        <!-- Header with emoji and title -->
        <div class="text-center py-12 px-6 bg-white bg-opacity-50">
          <div class="text-8xl mb-4 animate-bounce">{{ personality.emoji }}</div>
          <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            {{ personality.name }}
          </h1>
          <p class="text-2xl font-semibold text-gray-600">{{ personality.title }}</p>
          <div class="mt-4 inline-block px-4 py-2 bg-white rounded-full">
            <span class="text-lg font-bold" [ngClass]="personality.accentColor.replace('bg-', 'text-')">
              {{ percentage }}% Match
            </span>
          </div>
        </div>

        <!-- Description -->
        <div class="px-6 md:px-10 py-8 bg-white">
          <p class="text-lg text-gray-700 leading-relaxed mb-8">
            {{ personality.description }}
          </p>

          <!-- Strengths -->
          <div class="mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">💪 Strengths</h3>
            <div class="space-y-2">
              <div
                *ngFor="let strength of personality.strengths"
                class="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border-l-4 border-green-500"
              >
                <span class="text-2xl">✨</span>
                <span class="text-gray-700 font-medium">{{ strength }}</span>
              </div>
            </div>
          </div>

          <!-- Weaknesses -->
          <div class="mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">🌱 Areas to Develop</h3>
            <div class="space-y-2">
              <div
                *ngFor="let weakness of personality.weaknesses"
                class="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border-l-4 border-orange-500"
              >
                <span class="text-2xl">🎯</span>
                <span class="text-gray-700 font-medium">{{ weakness }}</span>
              </div>
            </div>
          </div>

          <!-- Quote -->
          <div class="border-l-4 border-purple-500 pl-6 py-6 bg-purple-50 rounded-lg">
            <p class="text-lg italic text-gray-700">{{ personality.quote }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }
    .animate-bounce {
      animation: bounce 2s infinite;
    }
  `],
  animations: [
    trigger('fadeInScale', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class ResultCardComponent {
  @Input() personality!: FruitPersonality;
  @Input() percentage: number = 0;
}
