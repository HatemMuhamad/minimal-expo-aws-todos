import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import HomeScreen from "../src/screens/HomeScreen";

jest.mock("../src/api/client", () => ({
  getTodos: jest.fn().mockResolvedValue([]),
  createTodo: jest
    .fn()
    .mockImplementation(async (title: string) => ({
      id: "1",
      title,
      createdAt: new Date().toISOString(),
    })),
}));

describe("HomeScreen", () => {
  it("renders and adds a todo", async () => {
    const { getByPlaceholderText, getByText } = render(<HomeScreen />);
    const input = getByPlaceholderText("New todo title");
    fireEvent.changeText(input, "Test");
    fireEvent.press(getByText("Add"));

    await waitFor(() => {
      expect(getByText("Test")).toBeTruthy();
    });
  });
});
