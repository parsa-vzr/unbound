export function formatElapsedParts(elapsedMs: number) {
  const totalSec = Math.floor(Math.max(0, elapsedMs) / 1000);
  const days = Math.floor(totalSec / 86_400);
  const rem = totalSec % 86_400;
  const hours = Math.floor(rem / 3600);
  const minutes = Math.floor((rem % 3600) / 60);
  const seconds = rem % 60;
  return { days, hours, minutes, seconds };
}

export function pad2(n: number) {
  return n.toString().padStart(2, '0');
}

export function padDays(n: number) {
  return n.toString().padStart(3, '0');
}