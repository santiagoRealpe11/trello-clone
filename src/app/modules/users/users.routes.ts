import { Routes } from '@angular/router';
import { UsersTable } from './pages/users-table/users-table';

export const usersRoutes: Routes = [
  {
    path: '',
    component: UsersTable,
  },
];
