// Icônes (traits simples, 24 × 24).
const s = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICONS: Record<string, string> = {
  select: s('<path d="M5 3.5l13 8.2-6 1.4-2.9 5.6z"/>'),
  line: s('<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.6"/><circle cx="19" cy="5" r="1.6"/>'),
  rect: s('<rect x="4" y="6" width="16" height="12" rx="0.5"/>'),
  circle: s('<circle cx="12" cy="12" r="7.5"/><path d="M12 12h7.5"/>'),
  pushpull: s('<path d="M4 15l8 4 8-4-8-4z"/><path d="M12 11V3m-3 3l3-3 3 3"/>'),
  move: s('<path d="M12 3v18M3 12h18M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>'),
  rotate: s('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>'),
  scale: s('<rect x="4" y="10" width="10" height="10"/><path d="M10 4h10v10M14 10l6-6"/>'),
  tape: s('<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v3M11 8v4M15 8v3M19 8v3"/>'),
  eraser: s('<path d="M8.5 19.5h11M4.6 15.4l8.8-8.8a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 18H7.2z"/>'),
  paint: s('<path d="M5 11l6-6 7 7-6 6z"/><path d="M18.5 15.5s2 2.3 2 3.5a2 2 0 0 1-4 0c0-1.2 2-3.5 2-3.5z"/>'),
  orbit: s('<ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M15.5 6.8l1.7 1.3-1.9.9"/>'),
  pan: s('<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-5.5V4.5a1.5 1.5 0 0 1 3 0V11m0-5a1.5 1.5 0 0 1 3 0v6c0 4-2.5 8-6.5 8-3 0-4.5-2-6-4.5L5 13a1.5 1.5 0 0 1 2.5-1.5L8 12"/>'),
  undo: s('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
  redo: s('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),
  file: s('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
  open: s('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  save: s('<path d="M12 4v11m-4-4l4 4 4-4"/><path d="M5 19h14"/>'),
  image: s('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>'),
};
