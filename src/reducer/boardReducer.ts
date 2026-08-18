import type { BoardState, BoardAction } from "../types/board";

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "ADD_CARD": {
      const id = `card-${Date.now()}`;
      const newCard = { id, title: action.title };
      const column = state.columns[action.columnId];

      return {
        ...state,
        cards: { ...state.cards, [id]: newCard },
        columns: {
          ...state.columns,
          [action.columnId]: {
            ...column,
            cardIds: [...column.cardIds, id],
          },
        },
      };
    }

    case "DELETE_CARD": {
      const column = state.columns[action.columnId];
      const { [action.cardId]: _removed, ...remainingCards } = state.cards;

      return {
        ...state,
        cards: remainingCards,
        columns: {
          ...state.columns,
          [action.columnId]: {
            ...column,
            cardIds: column.cardIds.filter((id) => id !== action.cardId),
          },
        },
      };
    }

    case "EDIT_CARD": {
      const card = state.cards[action.cardId];
      return {
        ...state,
        cards: {
          ...state.cards,
          [action.cardId]: { ...card, title: action.title },
        },
      };
    }
    case "MOVE_CARD": {
      const { cardId, fromColumnId, toColumnId, toIndex } = action;
      const fromColumn = state.columns[fromColumnId];
      const toColumn = state.columns[toColumnId];

      // Remove card from source column
      const fromCardIds = fromColumn.cardIds.filter((id) => id !== cardId);

      // Insert card into destination column at toIndex
      const toCardIds =
        fromColumnId === toColumnId
          ? fromCardIds
          : [...toColumn.cardIds];
      toCardIds.splice(toIndex, 0, cardId);

      return {
        ...state,
        columns: {
          ...state.columns,
          [fromColumnId]: { ...fromColumn, cardIds: fromCardIds },
          [toColumnId]: { ...toColumn, cardIds: toCardIds },
        },
      };
    }

    default:
      return state;
  }
}