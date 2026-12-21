// État central de l'interface (Zustand, version sans React).
import { createStore } from "zustand/vanilla";
import type { Units } from "./units";
export type ViewName = "top" | "front" | "right" | "iso" | "persp";
export type Projection = "perspective" | "orthographic";
export interface UIState {
  projection: Projection; view: ViewName | null; activeTool: string; units: Units;
  cursor: [number, number, number] | null; message: string;
  vcbLabel: string; vcbValue: string;
  selection: { faces: number[]; edges: number[] };
  canUndo: boolean; canRedo: boolean; undoLabel: string; redoLabel: string;
  stats: { faces: number; edges: number };
  paintColor: string;
  set: (p: Partial<UIState>) => void;
}
export const makeStore = () => createStore<UIState>()((set) => ({
  projection: "perspective", view: "persp", activeTool: "select", units: "m", cursor: null, message: "",
  vcbLabel: "", vcbValue: "", selection: { faces: [], edges: [] },
  canUndo: false, canRedo: false, undoLabel: "", redoLabel: "", stats: { faces: 0, edges: 0 }, paintColor: "#c9a27a",
  set: (p) => set(p),
}));
export type Store = ReturnType<typeof makeStore>;
