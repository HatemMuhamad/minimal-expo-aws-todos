export function parseJson<T>(raw: string | null | undefined): T {
  if (!raw) throw new Error("Empty body");
  try {
    return JSON.parse(raw) as T;
  } catch (err) {
    throw new Error("Invalid JSON");
  }
}
