import React from "react";
import type { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onToggle(id: string): void;
  onRemove(id: string): void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onRemove }) => {
  return (
    <li style={styles.item}>
      <label style={styles.label}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          style={{ marginRight: ".5rem" }}
        />
        <span
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            opacity: todo.completed ? 0.6 : 1,
          }}
        >
          {todo.text}
        </span>
      </label>

      <button aria-label="Remover" onClick={() => onRemove(todo.id)} style={styles.removeBtn}>
        ✕
      </button>
    </li>
  );
};

const styles: Record<string, React.CSSProperties> = {
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#f4f4f5",
    borderRadius: 8,
    padding: ".75rem .9rem",
    gap: ".75rem",
  },
  label: { display: "flex", alignItems: "center", cursor: "pointer", flex: 1 },
  removeBtn: {
    border: "none",
    background: "#ef4444",
    color: "#fff",
    borderRadius: 6,
    padding: ".25rem .6rem",
    cursor: "pointer",
  },
};

export default TodoItem;