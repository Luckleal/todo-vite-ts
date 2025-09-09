import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/header";
import TodoList from "./components/TodoList";
import type { Todo } from "./types";

function uid() {
  return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);
}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  // Exemplo de useEffect: loga sempre que a lista muda
  useEffect(() => {
    console.log("Lista de tarefas atualizada:", todos);
  }, [todos]);

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos]
  );

  function addTodo() {
    const text = input.trim();
    if (!text) return;
    const newTodo: Todo = { id: uid(), text, completed: false };
    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function removeTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addTodo();
  }

  return (
    <div style={styles.container}>
      <Header total={todos.length} completed={completedCount} />

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite uma nova tarefa…"
          style={styles.input}
          aria-label="Novo item"
        />
        <button type="submit" style={styles.addBtn}>Adicionar</button>
      </form>

      <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 680,
    margin: "2rem auto",
    padding: "1rem",
  },
  form: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: ".5rem",
    marginTop: "1rem",
  },
  input: {
    padding: ".75rem .9rem",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    outline: "none",
  },
  addBtn: {
    border: "none",
    padding: ".75rem 1rem",
    borderRadius: 8,
    background: "#3b82f6",
    color: "#fff",
    cursor: "pointer",
  },
};

export default App;
