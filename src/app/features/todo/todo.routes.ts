import type { Route } from "@angular/router";
import { TodoList } from "./pages/todo-list/todo-list";

export const TODO_ROUTES: Route[] = [
    {
        path: 'todo-list',
        component: TodoList
    }
]