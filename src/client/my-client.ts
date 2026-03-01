// src/client/test-client.ts ~annotator~
import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../server/index.js";

const client = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: "http://localhost:8000/trpc",
      headers: {
        authorization: "super-secret-token",
      },
    }),
  ],
});

async function main() {
  const user = await client.user.getById.query({ id: "2" });
  console.log("user:", user);
}

main();
