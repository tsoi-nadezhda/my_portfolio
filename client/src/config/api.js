/** Empty in local dev → Vite proxy (/api → localhost:3001) */
export function apiUrl(path) {
  const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
  return base ? `${base}${path}` : path;
}
