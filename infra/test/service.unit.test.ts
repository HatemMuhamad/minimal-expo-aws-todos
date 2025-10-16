import * as repo from "../lambda/repository/todoRepository";
import { createTodo, listTodos } from "../lambda/services/todoService";

jest.mock("../lambda/repository/todoRepository");

describe("todoService", () => {
  beforeEach(() => jest.resetAllMocks());

  it("createTodo saves and returns record", async () => {
    (repo.saveTodo as jest.Mock).mockResolvedValue(undefined);
    const res = await createTodo(" Title ");
    expect(res.title).toBe("Title");
    expect(repo.saveTodo).toHaveBeenCalled();
  });

  it("listTodos delegates to repo", async () => {
    (repo.listTodos as jest.Mock).mockResolvedValue([]);
    const res = await listTodos();
    expect(res).toEqual([]);
    expect(repo.listTodos).toHaveBeenCalled();
  });
});
