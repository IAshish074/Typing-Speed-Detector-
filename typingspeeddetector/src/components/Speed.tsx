import { useState, useEffect } from "react";


function Speed() {
  const [time, setTime] = useState<number>(0);
  const [wpm, setWpm] = useState<number>(0);
  const [text, setText] = useState<string>("");
  const [start, setStart] = useState<boolean>(false);

  
  useEffect(() => {
    if (!start) return;

    const interval = window.setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [start]);

  
  useEffect(() => {
    const words = text
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length;

    const minutes = time / 60;

    if (minutes > 0) {
      setWpm(Math.round(words / minutes));
    } else {
      setWpm(0);
    }
  }, [text, time]);

 
  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    setText(e.target.value);
  };


  const toggleButton = (
    e: React.MouseEvent<HTMLButtonElement>
  ): void => {
    e.preventDefault();
    setStart((prev) => !prev);
  };


  const resetTest = (): void => {
    setStart(false);
    setTime(0);
    setWpm(0);
    setText("");
  };

  return (
    <div className="speed-container">
      <div className="speed-card">
        <div className="speed-header">
          <h1>Typing Speed Test</h1>
          <h3>
            {start
              ? "Typing test is running..."
              : "Press Start to begin typing"}
          </h3>
        </div>

        <textarea
          className="speed-textarea"
          placeholder="Start typing here..."
          value={text}
          onChange={handleChange}
          disabled={!start}
        />

        <div className="stats">
          <div className="stat-box">
            <strong>Time</strong>
            <br />
            {time}s
          </div>

          <div className="stat-box">
            <strong>WPM</strong>
            <br />
            {wpm}
          </div>

          <div className="stat-box">
            <strong>Words</strong>
            <br />
            {
              text
                .trim()
                .split(/\s+/)
                .filter((word) => word.length > 0).length
            }
          </div>
        </div>

        <div className="btn-group">
          <button
            type="button"
            className="btn start-btn"
            onClick={toggleButton}
          >
            {start ? "Stop Test" : "Start Test"}
          </button>

          <button
            type="button"
            className="btn reset-btn"
            onClick={resetTest}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Speed;