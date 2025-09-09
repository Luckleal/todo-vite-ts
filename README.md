# To-Do List (React + TypeScript + Vite)

Uma aplicação simples de lista de tarefas para praticar **Vite**, **React com TypeScript**, **useState/useEffect** e **componentização**.

## 🚀 Sobre o Projeto
O usuário pode **adicionar tarefas**, **listar** o que foi adicionado e **marcar/desmarcar como concluída** (com feedback visual). Não há persistência: ao recarregar, a lista volta ao estado inicial.

## 🧰 Tecnologias Utilizadas
- Vite
- React 18
- TypeScript
- CSS simples (bônus com Tailwind opcional)

## 🗂️ Estrutura de Componentes
- **`App`**: componente raiz; mantém os estados principais (`todos`, `input`) e funções de adicionar, alternar e remover. Passa dados/handlers via **props**.
- **`Header`**: mostra o título e o resumo de progresso (concluídas/total).
- **`TodoList`**: recebe o array de tarefas e renderiza a lista.
- **`TodoItem`**: item individual, com checkbox para concluir e botão para remover.
- **`types.ts`**: define a interface `Todo`.

Fluxo: `App` ➜ (props) ➜ `Header` / `TodoList` ➜ `TodoItem`.  
Ações do item sobem para o `App` por callbacks (`onToggle`, `onRemove`).

## 🧠 Gerenciamento de Estado (useState)
Estados no `App`:
```tsx
const [todos, setTodos] = useState<Todo[]>([]);
const [input, setInput] = useState("");
