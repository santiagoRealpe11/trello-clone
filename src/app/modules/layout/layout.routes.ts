import { Routes } from '@angular/router';
import { Layout } from './components/layout/layout';

export const layoutRoutes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        redirectTo: 'boards',
        pathMatch: 'full'
      },
      {
        path: 'boards',
        loadChildren: () =>
          import('../boards/boards.routes').then((m) => m.boardsRoutes),
      },
      {
        path: 'profile',
        loadChildren: () =>
          import('../profile/profile.routes').then((m) => m.profileRoutes),
      },
      {
        path: 'users',
        loadChildren: () =>
          import('../users/users.routes').then((m) => m.usersRoutes),
      },
    ],
  },
];