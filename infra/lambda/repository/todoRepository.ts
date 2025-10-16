import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";

export interface TodoRecord {
  id: string;
  title: string;
  createdAt: string;
}

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const tableName = process.env.TABLE_NAME as string;

export async function saveTodo(todo: TodoRecord): Promise<void> {
  await client.send(
    new PutCommand({
      TableName: tableName,
      Item: todo,
      ConditionExpression: "attribute_not_exists(id)",
    })
  );
}

export async function listTodos(): Promise<TodoRecord[]> {
  const res = await client.send(new ScanCommand({ TableName: tableName }));
  return (res.Items ?? []) as TodoRecord[];
}
