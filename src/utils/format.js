export const releaseYear = (date) => (date ? String(date).slice(0, 4) : null);

/** 115 -> "1h 55m" */
export function formatRuntime(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h${m ? ` ${m}m` : ''}` : `${m}m`;
}
