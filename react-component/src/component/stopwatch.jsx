
import { useState, useRef, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const timer = useRef(null);

  const start = () => {
    if (timer.current) return;

    timer.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(timer.current);
    timer.current = null;
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  useEffect(() => {
    return () => clearInterval(timer.current);
  }, []);

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  return (
    <div style={{textAlign:"center"}}>
      <h1>Stopwatch</h1>

      <h1>
        {String(hours).padStart(2, "0")} :
        {String(minutes).padStart(2, "0")} :
        {String(seconds).padStart(2, "0")}
      </h1>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Stopwatch;
