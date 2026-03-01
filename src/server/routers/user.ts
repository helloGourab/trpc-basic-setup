// src/server/routers/user.ts ~annotator~
import { z } from "zod";
import { db, userModel } from "../../db";
import { router, publicProcedure } from "../trpc";

export const userRouter = router({
  list: publicProcedure // GET /api/user -> get all users
    .output(z.array(userModel))
    .query(() => db.user.findMany()),

  add: publicProcedure // POST /api/user -> create new user
    .input(z.object({ name: z.string(), email: z.string().email() }))
    .output(userModel)
    .mutation(({ input }) => db.user.create(input.name, input.email)),
});
