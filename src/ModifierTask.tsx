import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "./api";
import type { Todo, Priority } from "./types";

export default function ModifierTask() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("Moyenne");

  // Fetch task from JSON Server
  useEffect(() => {
    if (!id) return;

    const fetchTask = async () => {
      try {
        const res = await api.get<Todo>(`/tasks/${id}`);
        setText(res.data.text);
        setPriority(res.data.priority);
      } catch (err) {
        console.error("Erreur lors du fetch:", err);
      }
    };

    fetchTask();
  }, [id]);

  const handleUpdate = async () => {
    if (!id || !text.trim()) return;

    const updatedTodo: Partial<Todo> = { text: text.trim(), priority };

    try {
      await api.put(`/tasks/${id}`, updatedTodo);
      navigate("/"); // Retour dans la page principale
    } catch (err) {
      console.error("Erreur lors de la mise à jour:", err);
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="w-2/3 bg-base-300 p-5 rounded-2xl flex flex-col gap-4">
        <h2 className="text-xl font-bold">Modifier la tâche</h2>

        <input
          type="text"
          className="input w-full"
          value={text}
          onChange={(e) => setText(e.target.value)}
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

        <div className="flex gap-2">
          <button onClick={handleUpdate} className="btn btn-primary">
            Enregistrer
          </button>
          <button onClick={() => navigate("/")} className="btn btn-secondary">
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}
