import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [],
  template: `
    <div class="w-full">
      <!-- Progress bar container -->
      <div class="bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          class="bg-gradient-to-r from-purple-500 to-orange-500 h-full rounded-full transition-all duration-500 ease-out"
          [style.width.%]="progress"
        ></div>
      </div>
      <!-- Progress text -->
      <div class="flex justify-between items-center mt-2 text-sm">
        <span class="text-gray-600 font-medium">Progress</span>
        <span class="text-purple-600 font-bold">{{ progress }}%</span>
      </div>
    </div>
  `,
  styles: []
})
export class ProgressBarComponent {
  @Input() progress: number = 0;
}
