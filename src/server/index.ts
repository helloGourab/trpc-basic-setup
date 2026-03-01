// src/server/index.ts ~annotator~
import { router } from './trpc';
import { userRouter } from './routers/user';
import { todoRouter } from './routers/todo';

export const appRouter = router({
  user: userRouter, // namespaced under 'user'
  todo: todoRouter, // namespaced under 'todo'
});

export type AppRouter = typeof appRouter;
