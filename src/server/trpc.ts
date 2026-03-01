import { initTRPC, TRPCError } from '@trpc/server';
import * as trpcExpress from '@trpc/server/adapters/express';

// Simple context to grab the token
export const createContext = ({ req }: trpcExpress.CreateExpressContextOptions) => {
  return {
    token: req.headers.authorization,
  };
};

type Context = Awaited<ReturnType<typeof createContext>>;
const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;

// Simple token check middleware
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (ctx.token !== "super-secret-token") {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Wrong token, buddy.' });
  }
  return next();
});