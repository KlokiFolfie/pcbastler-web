// Simple line icons (24px grid, currentColor)
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const icons = {
  pc: svg('<rect x="6" y="2.5" width="12" height="19" rx="2"/><circle cx="12" cy="15" r="2.5"/><path d="M9 6.5h6M9 9h6"/>'),
  net: svg('<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.7 16a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19.5" r="1.2" fill="currentColor"/>'),
  smart: svg('<path d="M3 11l9-7.5 9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M12 11v3.5"/><path d="M9.2 13.2a4 4 0 1 0 5.6 0"/>'),
  repair: svg('<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3z"/><path d="M14.5 6.5L17 4l3 3-2.5 2.5"/><path d="M4 4l5 5M3 7l4-4"/>'),
  print: svg('<path d="M4 3.5h16"/><path d="M12 3.5v4"/><path d="M9.5 7.5h5l-2.5 3z"/><path d="M6 20.5h12"/><path d="M8 20.5v-3h8v3"/><path d="M9.5 17.5v-2h5v2"/>'),
  // Why us: people, spirit level, price tag
  why: [
    svg('<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2a5 5 0 0 1 5.5 5.3"/>'),
    svg('<rect x="2.5" y="8.5" width="19" height="7" rx="1.5"/><rect x="9.5" y="10.5" width="5" height="3" rx="1.5"/><path d="M6 8.5v2M18 8.5v2"/>'),
    svg('<path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9z"/><circle cx="8.5" cy="8.5" r="1.6"/>'),
  ],
};
