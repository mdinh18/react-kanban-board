export interface CardType {
  id: string;
  title: string;
  description?: string;
}

export interface ColumnType {
  id: string;
  title: string;
  cardIds: string[];
}

export interface BoardState {
  columns: Record<string, ColumnType>;
  columnOrder: string[];
  cards: Record<string, CardType>;
}

export type BoardAction =
  | { type: "ADD_CARD"; columnId: string; title: string }
  | { type: "DELETE_CARD"; columnId: string; cardId: string }
  | { type: "EDIT_CARD"; cardId: string; title: string }
  | { type: "MOVE_CARD"; cardId: string; fromColumnId: string; toColumnId: string; toIndex: number }
  | { type: "ADD_COLUMN"; title: string }
  | { type: "DELETE_COLUMN"; columnId: string };