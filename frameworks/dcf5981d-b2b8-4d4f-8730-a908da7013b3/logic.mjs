export function initializeTimer(minutes) {
  const mins = Math.max(1, Number(minutes) || 1);
  return mins * 60;
}

export function decrement(seconds) {
  return Math.max(seconds - 1, 0);
}

export function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const pad = n => String(n).padStart(2, "0");
  return `${pad(mins)}:${pad(secs)}`;
}
