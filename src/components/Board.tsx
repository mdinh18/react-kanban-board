import { useMemo } from "react";
import { useBoard } from "../context/BoardContext";
import Column from "./Column";

export default function Board() {
  const { board } = useBoard();

  const columnsWithCards = useMemo(() => {
    return board.columnOrder.map((columnId) => {
      const column = board.columns[columnId];
      const cards = column.cardIds.map((cardId) => board.cards[cardId]);
      return { column, cards };
    });
  }, [board]);

  return (
    <div className="board">
      {columnsWithCards.map(({ column, cards }) => (
        <Column key={column.id} column={column} cards={cards} />
      ))}
    </div>
  );
}