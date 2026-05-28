import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { Question } from '../../models/question.model';

@Component({
  selector: 'app-question-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="bg-white rounded-2xl shadow-2xl p-8 md:p-10 transition-all duration-300 hover:shadow-3xl"
      @fadeInOut
    >
      <!-- Question number -->
      <div class="text-sm font-semibold text-purple-600 mb-2">
        Question {{ questionNumber }} of {{ totalQuestions }}
      </div>

      <!-- Question text -->
      <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-8 leading-tight">
        {{ question.question }}
      </h2>

      <!-- Answer options -->
      <div class="space-y-3 mb-8">
        <button
          *ngFor="let option of question.options"
          (click)="onSelectOption(option.fruit)"
          [class.selected]="selectedFruit === option.fruit"
          class="w-full p-4 md:p-5 text-left rounded-xl border-2 transition-all duration-200 font-medium text-base md:text-lg"
          [ngClass]="{
            'border-purple-500 bg-purple-50 text-purple-700': selectedFruit === option.fruit,
            'border-gray-200 bg-gray-50 text-gray-700 hover:border-purple-300 hover:bg-purple-50': selectedFruit !== option.fruit
          }"
        >
          <span class="flex items-center gap-3">
            <span class="w-6 h-6 rounded-full border-2 flex items-center justify-center"
              [ngClass]="{
                'border-purple-500 bg-purple-500': selectedFruit === option.fruit,
                'border-gray-300': selectedFruit !== option.fruit
              }"
            >
              <span
                *ngIf="selectedFruit === option.fruit"
                class="w-2 h-2 bg-white rounded-full"
              ></span>
            </span>
            {{ option.text }}
          </span>
        </button>
      </div>
    </div>
  `,
  styles: [],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('300ms ease-in', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ opacity: 0, transform: 'translateY(-20px)' }))
      ])
    ])
  ]
})
export class QuestionCardComponent {
  @Input() question!: Question;
  @Input() questionNumber: number = 1;
  @Input() totalQuestions: number = 15;
  @Input() selectedFruit: string | null = null;
  @Output() optionSelected = new EventEmitter<string>();

  onSelectOption(fruit: string): void {
    this.optionSelected.emit(fruit);
  }
}
