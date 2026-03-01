// src/server/routers/todo.ts ~annotator~
import { z } from "zod";
import { db, todoModel } from "../../db";
import { router, publicProcedure } from "../trpc";

export const todoRouter = router({
  list: publicProcedure
    .output(z.array(todoModel))
    .query(() => db.todo.findMany()),

  add: publicProcedure
    .input(z.object({ task: z.string() }))
    .output(todoModel)
    .mutation(({ input }) => db.todo.create(input.task)),
});
