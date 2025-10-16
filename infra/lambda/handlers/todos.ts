import type { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { z } from "zod";
import { json } from "../shared/response.js";
import { parseJson } from "../shared/json.js";
import { logger } from "../shared/logger.js";
import { createTodo, listTodos } from "../services/todoService.js";

const CreateTodoSchema = z.object({ title: z.string().min(1).max(120) });

export async function handler(
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {
  try {
    if (event.httpMethod === "GET" && event.resource?.endsWith("/todos")) {
      const items = await listTodos();
      return json(200, { items });
    }

    if (event.httpMethod === "POST" && event.resource?.endsWith("/todos")) {
      const parsed = CreateTodoSchema.parse(
        parseJson<{ title: string }>(event.body)
      );
      const created = await createTodo(parsed.title);
      return json(201, created);
    }

    if (event.httpMethod === "OPTIONS") {
      return json(200, { ok: true });
    }

    return json(404, { message: "Not Found" });
  } catch (err: any) {
    logger.error("Handler error", { err });
    if (err?.name === "ZodError") {
      return json(400, { message: "Validation error", issues: err.issues });
    }
    if (err?.message === "Invalid JSON" || err?.message === "Empty body") {
      return json(400, { message: err.message });
    }
    return json(500, { message: "Internal Server Error" });
  }
}
