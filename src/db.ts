// src/db.ts ~annotator~
import { z } from "zod";

export const userModel = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});

export const todoModel = z.object({
  id: z.string(),
  task: z.string(),
  done: z.boolean(),
});

export type User = z.infer<typeof userModel>;
export type Todo = z.infer<typeof todoModel>;

export const db = {
  user: {
    data: [
      { id: "1", name: "John Doe", email: "john@example.com" },
      { id: "2", name: "Jane Smith", email: "jane@example.com" },
    ] as User[],
    findMany: () => db.user.data,
    findById: (id: string) => db.user.data.find((u) => u.id === id),
    create: (name: string, email: string) => {
      const user = { id: String(db.user.data.length + 1), name, email };
      db.user.data.push(user);
      return user;
    },
  },
  todo: {
    data: [
      { id: "1", task: "Buy Milk", done: false },
      { id: "2", task: "Learn tRPC", done: true },
    ] as Todo[],
    findMany: () => db.todo.data,
    create: (task: string) => {
      const todo = { id: String(db.todo.data.length + 1), task, done: false };
      db.todo.data.push(todo);
      return todo;
    },
  },
};