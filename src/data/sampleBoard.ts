import type { BoardState } from "../types/board";

export const sampleBoard: BoardState = {
  columns: {
    "col-1": { id: "col-1", title: "To Do", cardIds: ["card-1", "card-2"] },
    "col-2": { id: "col-2", title: "In Progress", cardIds: ["card-3"] },
    "col-3": { id: "col-3", title: "Done", cardIds: [] },
  },
  columnOrder: ["col-1", "col-2", "col-3"],
  cards: {
    "card-1": { id: "card-1", title: "Learn useReducer" },
    "card-2": { id: "card-2", title: "Build Kanban board", description: "Practice normalized state" },
    "card-3": { id: "card-3", title: "Set up Vite project" },
  },
};