import { Routes } from '@angular/router';
import { Board } from './pages/board/board';
import { Boards } from './pages/boards/boards';

export const boardsRoutes: Routes = [
  {
    path: '',
    component: Boards
  },
  {
    path: ':id',
    component: Board
  },
];