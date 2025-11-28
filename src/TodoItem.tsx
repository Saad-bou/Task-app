import { Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Todo } from "./types";

type Props = {
  todo: Todo;
  onDelete: () => void;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
};

export default function TodoItem({ todo, onDelete, isSelected, onToggleSelect }: Props) {
  const navigate = useNavigate();

  return (
    <li className="p-3 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          className="checkbox checkbox-primary"
          checked={isSelected}
          onChange={() => onToggleSelect(todo.id)}
        />
        <span className="text-md font-bold">{todo.text}</span>
        <span
          className={`badge badge-sm badge-soft ${
            todo.priority === "Urgent"
              ? "badge-error"
              : todo.priority === "Moyenne"
              ? "badge-warning"
              : "badge-success"
          }`}
        >
          {todo.priority}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/modifier/${todo.id}`)}
          className="btn btn-sm btn-warning btn-soft"
        >
          Modifier
        </button>
        <button onClick={onDelete} className="btn btn-sm btn-error btn-soft">
          <Trash className="w-4 h-4" />
        </button>
      </div>
    </li>
  );
}
