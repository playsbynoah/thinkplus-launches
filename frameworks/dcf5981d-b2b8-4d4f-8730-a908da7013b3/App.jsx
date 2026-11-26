import React, { useState, useEffect, useRef } from "react";
import { initializeTimer, formatTime, decrement } from "./logic.mjs";

export default function App() {
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [secondsRemaining, setSecondsRemaining] = useState(initializeTimer(25));
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Update timer when focusMinutes changes (only when paused)
  useEffect(() => {
    if (!isRunning) {
      setSecondsRemaining(initializeTimer(focusMinutes));
    }
  }, [focusMinutes, isRunning]);

  // Timer effect
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsRemaining(prev => {
          const next = decrement(prev);
          if (next === 0) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleStartPause = () => setIsRunning(r => !r);
  const handleReset = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setSecondsRemaining(initializeTimer(focusMinutes));
  };

  return (
    <div className="container">
      <h1>Orbit Focus</h1>
      <div className="timer-display" aria-live="polite" aria-atomic="true">
        {formatTime(secondsRemaining)}
      </div>
      <div className="controls">
        <label htmlFor="minutes-input">Focus minutes:</label>
        <input
          id="minutes-input"
          type="number"
          min="1"
          max="180"
          value={focusMinutes}
          onChange={e => setFocusMinutes(Number(e.target.value))}
          disabled={isRunning}
          aria-label="Set focus minutes"
        />
        <button onClick={handleStartPause} aria-label={isRunning ? "Pause timer" : "Start timer"}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={handleReset} aria-label="Reset timer" disabled={!isRunning && secondsRemaining===initializeTimer(focusMinutes)}>
          Reset
        </button>
      </div>
    </div>
  );
}
