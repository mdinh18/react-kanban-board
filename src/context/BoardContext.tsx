import { createContext, useContext, useEffect, useReducer } from "react";
import type { ReactNode, Dispatch } from "react";
import { boardReducer } from "../reducer/boardReducer";
import { sampleBoard } from "../data/sampleBoard";
import type { BoardState, BoardAction } from "../types/board";

interface BoardContextType {
  board: BoardState;
  dispatch: Dispatch<BoardAction>;
}

const BoardContext = createContext<BoardContextType | undefined>(undefined);

const STORAGE_KEY = "kanban-board";

function loadInitialState(): BoardState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as BoardState) : sampleBoard;
  } catch {
    return sampleBoard;
  }
}

export function BoardProvider({ children }: { children: ReactNode }) {
  const [board, dispatch] = useReducer(boardReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  }, [board]);

  return (
    <BoardContext.Provider value={{ board, dispatch }}>
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard() {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error("useBoard must be used within a BoardProvider");
  }
  return context;
}