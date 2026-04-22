import Elysia, { t } from "elysia";
import { UserService } from "./user.service";

const userService = new UserService();

export const users = new Elysia({ prefix: '/users' })
    .post('/create-user', ({body}) => userService.createUser(body.name, body.email), {
            body: t.Object({
                name: t.String(),
                email: t.String({ format: 'email' })
            })
        })
    .get('/get-users', () => userService.getUsers());