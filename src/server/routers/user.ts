// src/server/routers/user.ts ~annotator~
import { z } from "zod";
import { db, userModel } from "../../db";
import { router, publicProcedure, protectedProcedure } from "../trpc";

export const userRouter = router({
  list: publicProcedure // GET /api/user -> get all users
    .output(z.array(userModel))
    .query(() => db.user.findMany()),

  add: publicProcedure // POST /api/user -> create new user
    .input(z.object({ name: z.string(), email: z.string().email() }))
    .output(userModel)
    .mutation(({ input }) => db.user.create(input.name, input.email)),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .output(userModel.nullable()) // Return null if not found
    .query(({ input }) => {
      return db.user.findById(input.id) ?? null;
    }),
});
