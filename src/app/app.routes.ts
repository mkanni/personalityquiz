import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { QuizComponent } from './pages/quiz/quiz.component';
import { ResultComponent } from './pages/result/result.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    data: { title: 'Home - Fruit Personality Quiz' }
  },
  {
    path: 'quiz',
    component: QuizComponent,
    data: { title: 'Quiz - Fruit Personality Quiz' }
  },
  {
    path: 'result',
    component: ResultComponent,
    data: { title: 'Result - Fruit Personality Quiz' }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
