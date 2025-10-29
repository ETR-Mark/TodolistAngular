import { Routes } from '@angular/router';
import { todosResolver } from './todos/todos.resolver';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'todos',
    loadComponent: () => import('./todos/todos').then((m) => m.Todos),
    resolve: {
      todos: todosResolver,
    },
  },
  {
    path: 'todos/create',
    pathMatch: 'full',
    loadComponent: () => import('./todos/todo-create/todo-create').then((m) => m.TodoCreate),
  },
  {
    path: 'todos/:id',
    loadComponent: () => import('./todos/todo-details/todo-details').then((m) => m.TodoDetails),
  },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((m) => m.NotFound),
  },
];
