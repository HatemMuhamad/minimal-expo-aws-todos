import Constants from "expo-constants";

const API_BASE_URL: string | undefined = (Constants?.expoConfig?.extra as any)
  ?.API_BASE_URL;

export type Todo = {
  id: string;
  title: string;
  createdAt: string;
};

export async function getTodos(): Promise<Todo[]> {
  assertApiBase();
  const res = await fetch(`${API_BASE_URL}/todos`);
  if (!res.ok) throw new Error(`GET /todos failed: ${res.status}`);
  const data = (await res.json()) as { items: Todo[] };
  return data.items;
}

export async function createTodo(title: string): Promise<Todo> {
  assertApiBase();
  const res = await fetch(`${API_BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error(`POST /todos failed: ${res.status}`);
  return (await res.json()) as Todo;
}

function assertApiBase(): asserts API_BASE_URL is string {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL not set in expo extra");
  }
}
