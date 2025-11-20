import { Component } from '@angular/core';
import { TodoTable } from '~features/todo/components/todo-table/todo-table';

@Component({
  selector: 'app-todo-list',
  imports: [TodoTable],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList {

}
