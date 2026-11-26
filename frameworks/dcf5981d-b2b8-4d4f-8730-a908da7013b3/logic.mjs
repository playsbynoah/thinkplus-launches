export const ACTIONS = {
  TICK: 'tick',
  PAUSE: 'pause',
  RESUME: 'resume',
  RESET: 'reset',
  SET_FOCUS: 'set_focus',
};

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
  const pad = n => String(n).padStart(2, '0');
  return `${pad(mins)}:${pad(secs)}`;
}

export function timerReducer(state, action) {
  switch (action.type) {
    case ACTIONS.TICK:
      const next = decrement(state.secondsRemaining);
      return {
        ...state,
        secondsRemaining: next,
        isRunning: next > 0,
      };
    case ACTIONS.PAUSE:
      return { ...state, isRunning: false };
    case ACTIONS.RESUME:
      return { ...state, isRunning: true };
    case ACTIONS.RESET:
      return {
        ...state,
        secondsRemaining: initializeTimer(state.focusMinutes),
        isRunning: false,
      };
    case ACTIONS.SET_FOCUS:
      const clamped = Math.min(180, Math.max(1, Number(action.payload) || 1));
      return {
        ...state,
        focusMinutes: clamped,
        secondsRemaining: initializeTimer(clamped),
        isRunning: false,
      };
    default:
      return state;
  }
}
