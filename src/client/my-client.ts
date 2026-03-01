// src/client/test-client.ts ~annotator~
import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../server/index.js";

const client = createTRPCClient<AppRouter>({
  links: [httpBatchLink({ url: "http://localhost:8000/trpc" })],
});

async function main() {
  // get all users
  const users = await client.user.list.query();
  console.log("All users:", users);

  // create a user
  const newUser = await client.user.add.mutate({
    name: "Bob",
    email: "bob@example.com",
  });
  console.log("Created user:", newUser);
}

main();
