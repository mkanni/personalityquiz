import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="bg-gradient-to-r from-purple-600 to-orange-500 shadow-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-2">
            <span class="text-2xl">🍎🍌🍇🍊</span>
            <a
              routerLink="/"
              class="text-white font-bold text-xl hover:text-yellow-200 transition-colors"
            >
              Fruit Quiz
            </a>
          </div>
          <div class="hidden sm:flex items-center gap-6">
            <a
              routerLink="/"
              class="text-white hover:text-yellow-200 transition-colors font-medium"
            >
              Home
            </a>
            <a
              routerLink="/quiz"
              class="text-white hover:text-yellow-200 transition-colors font-medium"
            >
              Quiz
            </a>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: []
})
export class NavbarComponent {}
