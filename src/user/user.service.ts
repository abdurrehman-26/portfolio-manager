import { prisma } from "../../lib/prisma";

export class UserService {
  constructor() {}

  async createUser(name: string, email: string) {
    const user = await prisma.user.create({
      data: {
        name,
        email,
      },
    });
    return user;
  }

  async getUsers() {
    return await prisma.user.findMany();
  }
}
