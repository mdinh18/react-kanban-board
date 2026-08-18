import { useState, useRef, useEffect } from "react";
import type { CardType } from "../types/board";
import { useBoard } from "../context/BoardContext";

interface CardProps {
  card: CardType;
  columnId: string;
  index: number;
}

export default function Card({ card, columnId, index }: CardProps) {
  const { dispatch } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(card.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  function handleSave() {
    const trimmed = draftTitle.trim();
    if (trimmed) {
      dispatch({ type: "EDIT_CARD", cardId: card.id, title: trimmed });
    }
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setDraftTitle(card.title);
      setIsEditing(false);
    }
  }

  function handleDragStart(e: React.DragEvent) {
    e.dataTransfer.setData("cardId", card.id);
    e.dataTransfer.setData("fromColumnId", columnId);
    e.dataTransfer.setData("fromIndex", String(index));
  }

  if (isEditing) {
    return (
      <div className="card">
        <input
          ref={inputRef}
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
        />
      </div>
    );
  }

  return (
    <div
      className="card"
      draggable
      onDragStart={handleDragStart}
      onClick={() => setIsEditing(true)}
    >
      <p>{card.title}</p>
      {card.description && <small>{card.description}</small>}
      <button
        onClick={(e) => {
          e.stopPropagation();
          dispatch({ type: "DELETE_CARD", columnId, cardId: card.id });
        }}
      >
        ✕
      </button>
    </div>
  );
}