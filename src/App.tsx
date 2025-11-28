import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { api } from "./api";
import type { Todo, Priority } from "./types";
import { Construction } from "lucide-react";


function App() {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState<Priority>("Moyenne");
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [selectedTodos, setSelectedTodos] = useState<Set<string>>(new Set());

  // Fetch todos from backend on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/tasks");
        setTodos(res.data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  const addTodo = async () => {
    if (!input.trim()) return;
    const newTodo: Todo = { id: Date.now().toString(), text: input.trim(), priority };
    try {
      await api.post("/tasks", newTodo);
      setTodos([newTodo, ...todos]);
      setInput("");
      setPriority("Moyenne");
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleSelectedTodo = (id: string) => {
    const newSelected = new Set(selectedTodos);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedTodos(newSelected);
  };

  const finishSelected = async () => {
    for (const id of selectedTodos) {
      await api.delete(`/tasks/${id}`);
    }
    setTodos(todos.filter((t) => !selectedTodos.has(t.id)));
    setSelectedTodos(new Set());
  };

  const filteredTodos = filter === "Tous" ? todos : todos.filter((t) => t.priority === filter);

  const urgentCount = todos.filter((t) => t.priority === "Urgent").length;
  const mediumCount = todos.filter((t) => t.priority === "Moyenne").length;
  const lowCount = todos.filter((t) => t.priority === "Basse").length;
  const totalCount = todos.length;

  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        {/* Input & Add */}
        <div className="flex gap-4">
          <input
            type="text"
            className="input w-full"
            placeholder="Ajouter une tache..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgent">Urgent</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>
          <button onClick={addTodo} className="btn btn-primary">
            Ajouter
          </button>
        </div>

        {/* Filters & Finish selection */}
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            className={`btn btn-soft ${filter === "Tous" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Tous")}
          >
            Tous({totalCount})
          </button>
          <button
            className={`btn btn-soft ${filter === "Urgent" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Urgent")}
          >
            Urgent({urgentCount})
          </button>
          <button
            className={`btn btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Moyenne")}
          >
            Moyenne({mediumCount})
          </button>
          <button
            className={`btn btn-soft ${filter === "Basse" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Basse")}
          >
            Basse({lowCount})
          </button>
          <button
            onClick={finishSelected}
            className="btn btn-primary ml-auto"
            disabled={selectedTodos.size === 0}
          >
            Finir la selection {selectedTodos.size}
          </button>
        </div>

        {/* Todo List */}
        {filteredTodos.length > 0 ? (
          <ul className="divide-y divide-primary/20">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                isSelected={selectedTodos.has(todo.id)}
                onDelete={() => deleteTodo(todo.id)}
                onToggleSelect={toggleSelectedTodo}
              />
            ))}
          </ul>
        ) : (
          <div className="flex justify-center items-center flex-col p-5">
            <Construction strokeWidth={1} className="w-40 h-40 text-primary" />
            <p className="text-sm">Aucune tache pour ce filtre</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
