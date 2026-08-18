import { memo } from "react";
import type { ColumnType, CardType } from "../types/board";
import Card from "./Card";
import AddCardForm from "./AddCardForm";

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
}

function Column({ column, cards }: ColumnProps) {
  return (
    <div className="column">
      <h3>{column.title}</h3>
      {cards.map((card, index) => (
        <Card key={card.id} card={card} columnId={column.id} index={index} />
      ))}
      <AddCardForm columnId={column.id} />
    </div>
  );
}

export default memo(Column);