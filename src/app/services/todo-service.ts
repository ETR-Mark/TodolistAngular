import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type { Todo } from '../../types/Todo';
import { ApiResponse } from '../../types/ApiResponse';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private baseUrl: string = 'http://localhost:5102';
  constructor(private http: HttpClient) {}

  getTodos(): Observable<Todo[]> {
    return this.http
      .get<ApiResponse<Todo[]>>(`${this.baseUrl}/api/todos`)
      .pipe(map((response) => response.data));
  }

  getTodoById(id: number): Observable<Todo> {
    return this.http
      .get<ApiResponse<Todo>>(`${this.baseUrl}/api/todos/${id}`)
      .pipe(map((response) => response.data));
  }

  getTodoByKeyword(keyword: string): Observable<Todo[]> {
    return this.http
      .get<ApiResponse<Todo[]>>(`${this.baseUrl}/api/todos/search?keyword=${keyword}`)
      .pipe(map((response) => response.data));
  }

  markAsCompleted(id: number): Observable<Todo> {
    return this.http
      .put<ApiResponse<Todo>>(`${this.baseUrl}/api/todos/markAsCompleted/${id}`, {})
      .pipe(map((response) => response.data));
  }

  addTodo(todo: Todo): Observable<Todo> {
    return this.http
      .post<ApiResponse<Todo>>(`${this.baseUrl}/api/todos`, todo)
      .pipe(map((response) => response.data));
  }

  updateTodo(id: number, todo: Todo): Observable<Todo> {
    return this.http
      .put<ApiResponse<Todo>>(`${this.baseUrl}/api/todos/${id}`, todo)
      .pipe(map((response) => response.data));
  }

  deleteTodo(id: number): Observable<Todo> {
    return this.http
      .delete<ApiResponse<Todo>>(`${this.baseUrl}/api/todos/${id}`)
      .pipe(map((response) => response.data));
  }
}
