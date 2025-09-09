import React from "react";
import type { Todo } from "../types";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onToggle(id: string): void;
  onRemove(id: string): void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onRemove }) => {
  if (todos.length === 0) {
    return <p style={{ opacity: 0.7 }}>Nenhuma tarefa ainda. Adicione a primeira! 🙂</p>;
  }

  return (
    <ul style={styles.list}>
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onRemove={onRemove} />
      ))}
    </ul>
  );
};

const styles: Record<string, React.CSSProperties> = {
  list: {
    display: "grid",
    gap: ".5rem",
    listStyle: "none",
    padding: 0,
    margin: "1rem 0 0",
  },
};

export default TodoList;