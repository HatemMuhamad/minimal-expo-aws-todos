type Headers = Record<string, string>;

const defaultHeaders: Headers = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
};

export function json(statusCode: number, body: unknown, headers?: Headers) {
  return {
    statusCode,
    headers: { ...defaultHeaders, ...(headers ?? {}) },
    body: JSON.stringify(body),
  };
}

export function noContent() {
  return {
    statusCode: 204,
    headers: { ...defaultHeaders },
    body: "",
  };
}
