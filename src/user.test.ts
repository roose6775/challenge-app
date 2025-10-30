import request from "supertest";

import { app } from "../src/app.js";
import * as userRepository from "./repositories/users";

jest.mock("../src/repositories/users", () => ({
  list: jest.fn(),
  create: jest.fn(),
}));
const repo = userRepository as jest.Mocked<typeof userRepository>;

describe("User API", function () {
  describe("API works as expected - calls the correct repository methods", function () {
    it("should GET /api/users with 200 OK", function () {
      repo.list.mockResolvedValue([{ id: 1, name: "John", email: "john@example.com", createdAt: new Date(), updatedAt: new Date() }]);

      return request(app)
        .get("/api/users")
        .expect((response) => {
          expect(response.status).toEqual(200);
          expect(response.body).toEqual([{ id: 1, name: "John", email: "john@example.com", createdAt: expect.any(String), updatedAt: expect.any(String) }]);
        });
    });

    it("should POST /api/users with 201 Created", function () {
      const newUser = { name: "Jane", email: "jane@example.com" };
      repo.create.mockResolvedValue({ id: 2, ...newUser, createdAt: new Date(), updatedAt: new Date() });

      return request(app)
        .post("/api/users")
        .send(newUser)
        .expect((response) => {
          expect(response.status).toEqual(201);
          expect(response.body).toEqual({ id: 2, ...newUser, createdAt: expect.any(String), updatedAt: expect.any(String) });
        });
    });
  });
});
