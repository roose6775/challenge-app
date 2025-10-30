import { UniqueConstraintError } from "sequelize";
import { User as DBUser } from "../db";
import { DatabaseError } from "../errors";

export type User = {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function list(): Promise<User[]> {
  try {
    return await DBUser.findAll();
  } catch (error) {
    console.error("Error fetching users:", error);

    return [];
  }
}

export async function create(data: DBUser): Promise<User | null> {
  try {
    const user = await DBUser.create(data);

    return user ?? null;
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      throw new DatabaseError("Email already exists");
    }

    throw new DatabaseError("Failed to create user", error);
  }
}
