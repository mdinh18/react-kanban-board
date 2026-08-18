# Kanban Board — React Concepts Recap

A map of every core React concept used in this project, where it lives in the codebase, and why it mattered — written for interview prep and future reference.

---

## 1. Component composition & props
**Where:** `Board → Column → Card`, `Column → AddCardForm`

Clear parent-to-child data flow: `Board` computes `{ column, cards }` pairs and passes them down as props. `Card` and `Column` never fetch their own data — they receive exactly what they need. This is the foundation everything else builds on.

## 2. Normalized state
**Where:** `types/board.ts` — `BoardState`

Instead of nesting cards inside columns, state is flattened into `Record<string, T>` dictionaries (`cards`, `columns`) plus order arrays (`columnOrder`, `cardIds`).

**Why it mattered:** it made `MOVE_CARD` and `EDIT_CARD` simple, isolated updates instead of deep nested-array surgery — and it's directly why `React.memo` worked later (existing objects keep stable references when unrelated things change).

## 3. `useReducer` + discriminated unions
**Where:** `reducer/boardReducer.ts`, `BoardAction` type

Complex state with multiple related actions (`ADD_CARD`, `DELETE_CARD`, `EDIT_CARD`, `MOVE_CARD`) is a textbook case for `useReducer` over `useState`. The discriminated union (`{ type: "ADD_CARD"; ... } | { type: "DELETE_CARD"; ... }`) gives full TypeScript autocomplete and exhaustiveness inside the reducer's `switch`.

## 4. Controlled components
**Where:** `AddCardForm.tsx`, inline edit input in `Card.tsx`

`value` driven by state, `onChange` updating that state — React owns the input, not the DOM. Used twice: once for adding cards, once for editing them.

## 5. `useRef` + `useEffect` for imperative DOM work
**Where:** `Card.tsx` — auto-focus and select on entering edit mode

Refs are the escape hatch for things React's declarative model can't express directly (like focusing an input). `useEffect` is where that kind of side effect is allowed to run, after render, keyed on `[isEditing]`.

## 6. Context + custom hook
**Where:** `context/BoardContext.tsx` — `BoardProvider`, `useBoard()`

Prop drilling was felt firsthand (passing `dispatch` through `Column` when `Column` didn't need it) before fixing it. The `useContext` + throw-if-undefined + wrapper hook (`useBoard`) pattern is the standard, type-safe way to do this — not just `createContext` on its own.

## 7. Custom hooks for reusable logic
**Where:** `hooks/useLocalStorage.ts`

Generic, reusable — lazy `useState` initializer to avoid re-reading storage every render, `try/catch` around `JSON.parse` for corrupted data. Didn't directly plug into the reducer, since `useReducer`'s lazy-init API (third argument) differs from `useState`'s — `BoardContext.tsx` wired persistence separately.

## 8. Native browser APIs inside React (drag-and-drop)
**Where:** `Card.tsx` (`onDragStart`, `dataTransfer.setData`), `Column.tsx` (`onDragOver`, `onDrop`)

No library — raw HTML5 DnD events. Key lesson: `onDragOver` must call `preventDefault()` or the browser blocks the drop entirely. `dataTransfer` is a string-only bridge between the dragged element and the drop target, separate from React state.

## 9. `React.memo`
**Where:** `Card.tsx`, `Column.tsx`

Wraps a component so React skips re-rendering it if props are shallowly equal to last time. Verified in the actual DevTools Profiler rather than assumed — watched unrelated cards/columns bail out of re-rendering when a card was added elsewhere.

## 10. `useMemo`
**Where:** `Board.tsx` — `columnsWithCards`

The critical gotcha: `React.memo` on `Column` did nothing at first because `Board`'s inline `.map()` created a *new array reference* every render, even with identical contents. `useMemo` caches that computed array so it's only rebuilt when `board` actually changes — this is what made memoization on `Column` actually pay off.

## 11. Profiling as a practice, not a guess
**Where:** React DevTools Profiler sessions

Didn't just add `React.memo` and assume it worked — recorded renders, checked "What caused this update?" on specific nodes, and distinguished between an expected first-mount render (new card) versus a real re-render bailout (unrelated existing cards).

---

## The interview story

The strongest narrative isn't "I built a Kanban board" — it's:

> "I normalized my state upfront, which is what let `React.memo` actually work later, and I proved it with the profiler instead of just trusting the docs."

That's a specific, defensible technical narrative grounded in cause and effect, not a feature list.
