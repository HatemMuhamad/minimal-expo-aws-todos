import { v4 as uuid } from "uuid";
import type { TodoRecord } from "../repository/todoRepository.js";
import {
  saveTodo,
  listTodos as repoList,
} from "../repository/todoRepository.js";

export async function createTodo(title: string): Promise<TodoRecord> {
  const now = new Date().toISOString();
  const todo: TodoRecord = { id: uuid(), title: title.trim(), createdAt: now };
  await saveTodo(todo);
  return todo;
}

export async function listTodos(): Promise<TodoRecord[]> {
  return await repoList();
}
