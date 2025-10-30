import { NextFunction, Request, Response } from "express";
import * as userService from "../services/users";

const getUsers = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.list();

    res.json(users);
  } catch (error) {
    console.log("Error fetching users:", error);

    next(error);
  }
};

const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const newUser = await userService.create(req.body);

    res.status(201).json(newUser);
  } catch (error) {
    console.log("Error creating user:", error);

    next(error);
  }
};

export { getUsers, createUser };
