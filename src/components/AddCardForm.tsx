import { useState } from "react";
import type { FormEvent } from "react";
import { useBoard } from "../context/BoardContext";

interface AddCardFormProps {
  columnId: string;
}

export default function AddCardForm({ columnId }: AddCardFormProps) {
  const { dispatch } = useBoard();
  const [title, setTitle] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({ type: "ADD_CARD", columnId, title: title.trim() });
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New card title"
      />
      <button type="submit">Add</button>
    </form>
  );
}