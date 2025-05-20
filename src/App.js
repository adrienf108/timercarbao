import React, { useState, useRef } from 'react';
import './App.css';
import bgImage from './assets/ncis-carbao.jpg';

const QUICK_TIMES = [1, 2, 5, 10];

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function App() {
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const [initial, setInitial] = useState(60);
  const intervalRef = useRef(null);
  const gongRef = useRef(null);

  const start = () => {
    if (!running && seconds > 0) {
      setRunning(true);
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            if (gongRef.current) {
              gongRef.current.currentTime = 0;
              gongRef.current.play();
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const pause = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setSeconds(initial);
  };

  const quickSet = (min) => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setSeconds(min * 60);
    setInitial(min * 60);
  };

  return (
    <div className="App" style={{ backgroundImage: `url(${bgImage})` }}>
      <audio ref={gongRef} src={require('./assets/gong.mp3')} preload="auto" />
      <div className="overlay">
        <div className="header">
          <h1>N.C.I.S Carbao Val de Bussy</h1>
          <h2>Timer Networking</h2>
        </div>
        <div className="timer-container">
          <div className="quick-select">
            {QUICK_TIMES.map(min => (
              <button key={min} className="quick-btn" onClick={() => quickSet(min)}>
                {min} mn
              </button>
            ))}
          </div>
          <div className="timer-display">{formatTime(seconds)}</div>
          <div className="controls">
            {!running ? (
              <button className="main-btn" onClick={start} disabled={seconds === 0}>Start</button>
            ) : (
              <button className="main-btn" onClick={pause}>Pause</button>
            )}
            <button className="reset-btn" onClick={reset}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App; 