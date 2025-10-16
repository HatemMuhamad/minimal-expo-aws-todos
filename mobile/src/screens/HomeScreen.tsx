import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  ActivityIndicator,
  Alert,
} from "react-native";
import { createTodo, getTodos, type Todo } from "../api/client";

export default function HomeScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const items = await getTodos();
      setTodos(items);
    } catch (e: any) {
      Alert.alert("Error", e.message ?? "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  async function submit() {
    const trimmed = title.trim();
    if (!trimmed) return;
    setSubmitting(true);
    try {
      const created = await createTodo(trimmed);
      setTodos([created, ...todos]);
      setTitle("");
    } catch (e: any) {
      Alert.alert("Error", e.message ?? "Failed to create");
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "600" }}>Todos</Text>
      <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
        <TextInput
          placeholder="New todo title"
          value={title}
          onChangeText={setTitle}
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 8,
            borderRadius: 6,
          }}
        />
        <Button
          title={submitting ? "..." : "Add"}
          onPress={submit}
          disabled={submitting}
        />
      </View>

      {loading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                paddingVertical: 8,
                borderBottomWidth: 1,
                borderColor: "#eee",
              }}
            >
              <Text style={{ fontSize: 16 }}>{item.title}</Text>
              <Text style={{ color: "#888", fontSize: 12 }}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>
            </View>
          )}
          ListEmptyComponent={<Text>No todos yet</Text>}
        />
      )}
    </View>
  );
}
