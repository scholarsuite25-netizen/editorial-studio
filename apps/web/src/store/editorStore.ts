import { create } from "zustand";

interface EditorState {
  elements: any[];
  past: any[][];
  future: any[][];
  selectedId: string | null;
  addElement: (el: any) => void;
  updateElement: (id: string, updates: any) => void;
  reorderElement: (id: string, direction: "up" | "down" | "top" | "bottom") => void;
  setSelected: (id: string | null) => void;
  undo: () => void;
  redo: () => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  elements: [],
  past: [],
  future: [],
  selectedId: null,

  addElement: (el) =>
    set((state) => ({
      past: [...state.past, state.elements],
      future: [],
      elements: [...state.elements, el],
    })),

  updateElement: (id, updates) =>
    set((state) => ({
      past: [...state.past, state.elements],
      future: [],
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, ...updates } : el
      ),
    })),

  reorderElement: (id, direction) =>
    set((state) => {
      const idx = state.elements.findIndex(el => el.id === id);
      if (idx < 0) return state;
      
      const newElements = [...state.elements];
      const [el] = newElements.splice(idx, 1);
      
      if (direction === "up" && idx < state.elements.length - 1) newElements.splice(idx + 1, 0, el);
      else if (direction === "down" && idx > 0) newElements.splice(idx - 1, 0, el);
      else if (direction === "top") newElements.push(el);
      else if (direction === "bottom") newElements.unshift(el);
      else newElements.splice(idx, 0, el); // no change

      return {
        past: [...state.past, state.elements],
        future: [],
        elements: newElements
      };
    }),

  setSelected: (id) => set({ selectedId: id }),

  undo: () =>
    set((state) => {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      const newPast = state.past.slice(0, state.past.length - 1);
      return {
        past: newPast,
        future: [state.elements, ...state.future],
        elements: previous,
      };
    }),

  redo: () =>
    set((state) => {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      const newFuture = state.future.slice(1);
      return {
        past: [...state.past, state.elements],
        future: newFuture,
        elements: next,
      };
    }),
}));
