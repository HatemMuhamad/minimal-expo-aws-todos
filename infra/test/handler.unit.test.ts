import { handler } from "../lambda/handlers/todos";
import * as service from "../lambda/services/todoService";

jest.mock("../lambda/services/todoService", () => ({
  listTodos: jest.fn().mockResolvedValue([]),
  createTodo: jest.fn(),
}));

describe("todos handler", () => {
  test("GET /todos returns items", async () => {
    (service.listTodos as jest.Mock).mockResolvedValueOnce([]);
    const res = await handler({
      resource: "/todos",
      httpMethod: "GET",
    } as any);
    expect(res.statusCode).toBe(200);
  });

  test("POST /todos validates", async () => {
    const res = await handler({
      resource: "/todos",
      httpMethod: "POST",
      body: JSON.stringify({ title: "" }),
    } as any);
    expect(res.statusCode).toBe(400);
  });

  test("POST /todos creates", async () => {
    (service.createTodo as jest.Mock).mockResolvedValueOnce({
      id: "1",
      title: "X",
      createdAt: new Date().toISOString(),
    });
    const res = await handler({
      resource: "/todos",
      httpMethod: "POST",
      body: JSON.stringify({ title: "X" }),
    } as any);
    expect(res.statusCode).toBe(201);
  });
});
