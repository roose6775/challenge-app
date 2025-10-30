import { User } from "../db";

import * as usersRepository from "../repositories/users";

export async function list() {
  return await usersRepository.list();
}

export async function create(data: User) {
  return await usersRepository.create(data);
}
