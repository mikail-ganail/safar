import { Routes } from '@angular/router';
import { AUTHENTICATION_PATHS, ERROR_PATHS, ROOT_PATHS, TODO_PATHS } from './core/constants/paths.constants';
import { ERROR_URLS } from '~core/constants/urls.constants';

export const routes: Routes = [
  {
    path: ROOT_PATHS.home,
    loadChildren: async () =>
      import('./features/home/home.routes').then((module) => module.HOME_ROUTES),
    data: {preload: true},
  },
  {
    path: AUTHENTICATION_PATHS.base,
    loadChildren: async () =>
      import('./features/authentication/authentication.routes').then(
        (module) => module.AUTHENTICATION_ROUTES
      )
  },
  {
    path: TODO_PATHS.base,
    loadChildren: async () =>
      import('./features/todo/todo.routes').then((module) => module.TODO_ROUTES),
  },
  {
    path: ERROR_PATHS.base,
    loadChildren: async () =>
      import('./features/error/error.routes').then((module) => module.ERROR_ROUTES)
  },
  { path: '**', redirectTo: ERROR_URLS.notFound },
];
