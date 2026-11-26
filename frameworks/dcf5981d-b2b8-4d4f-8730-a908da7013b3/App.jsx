import React, { useEffect, useReducer, useRef } from "react";
import { initializeTimer, formatTime, timerReducer, ACTIONS } from "./logic.mjs";

export default function App() {
  const [state, dispatch] = useReducer(timerReducer, {
    focusMinutes: 25,
    secondsRemaining: initializeTimer(25),
    isRunning: false,
  });
  const intervalRef = useRef(null);

  // Timer tick effect
  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(() => {
        dispatch({ type: ACTIONS.TICK });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [state.isRunning]);

  // When seconds hit 0, stop timer (handled in reducer via isRunning flag)

  const handleStartPause = () => {
    dispatch({ type: state.isRunning ? ACTIONS.PAUSE : ACTIONS.RESUME });
  };

  const handleReset = () => {
    dispatch({ type: ACTIONS.RESET });
  };

  const handleFocusChange = e => {
    dispatch({ type: ACTIONS.SET_FOCUS, payload: Number(e.target.value) });
  };

  const isResetDisabled =
    !state.isRunning && state.secondsRemaining === initializeTimer(state.focusMinutes);

  return (
    <div className="container">
      <h1>Orbit Focus</h1>
      <div className="timer-display" aria-live="polite" aria-atomic="true">
        {formatTime(state.secondsRemaining)}
      </div>
      <div className="controls">
        <label htmlFor="minutes-input">Focus minutes:</label>
        <input
          id="minutes-input"
          type="number"
          min="1"
          max="180"
          value={state.focusMinutes}
          onChange={handleFocusChange}
          disabled={state.isRunning}
          aria-label="Set focus minutes"
        />
        <button onClick={handleStartPause} aria-label={state.isRunning ? "Pause timer" : "Start timer"}>
          {state.isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={handleReset} disabled={isResetDisabled} aria-label="Reset timer">
          Reset
        </button>
      </div>
    </div>
  );
}
