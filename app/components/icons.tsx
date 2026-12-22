const paths: Record<string, React.ReactNode> = {
  arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
  diagonal: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  search: <><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></>,
  pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  train: <><rect x="5" y="3" width="14" height="15" rx="2"/><path d="M5 10h14M12 3v7M8 18l-2 3m10-3 2 3M8 14h1m6 0h1"/></>,
  route: <><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h8a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h8"/></>,
  truck: <><path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  factory: <><path d="M3 21V9l6 4V9l6 4V9l6 4v8zM6 10V3h3v5m-2 9h2m2 0h2m2 0h2"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/></>,
  switch: <><path d="M5 3v18M19 3v5l-7 7v6M12 3v7M5 8h7m-7 6h7m-7 5h7"/></>,
  scan: <><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5m2-4h14"/></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6m-6 4h4"/></>,
  tool: <><path d="M14 6a5 5 0 0 0-6 6l-5 5 4 4 5-5a5 5 0 0 0 6-6l-3 3-3-3 2-4Z"/></>,
  filter: <><path d="M3 6h18M6 12h12m-8 6h4"/><circle cx="8" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  pause: <path d="M9 5v14m6-14v14"/>,
  play: <path d="m8 5 12 7-12 7V5Z"/>,
  check: <path d="m5 12 5 5L20 7"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
};

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name] ?? paths.arrow}</svg>;
}
