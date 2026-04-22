import { Elysia } from "elysia";
import { users } from "./user/user.controller";

const app = new Elysia().get("/", () => "Hello Elysia").use(users).listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
