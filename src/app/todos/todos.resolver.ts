import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { TodoService } from '../services/todo-service';
import { map } from 'rxjs';
import { Todo } from '../../types/Todo';

export const todosResolver: ResolveFn<Todo[]> = (route, state) => {
  const todoService = inject(TodoService);
  return todoService.getTodos();
};
