import { useState, useEffect, useRef } from "react";

const useTypewriter = (text, speed = 50, pause = 2000) => {
  const [displayText, setDisplayText] = useState("");
  const i = useRef(0);
  const pauseCounter = useRef(0);
  const isPaused = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPaused.current) {
        pauseCounter.current += speed;
        if (pauseCounter.current >= pause) {
          i.current = 0;
          pauseCounter.current = 0;
          isPaused.current = false;
          setDisplayText("");
        }
      } 
      else {
        if (i.current < text.length) {
          setDisplayText(text.substring(0, i.current + 1));
          i.current += 1;
        } 
        else isPaused.current = true;
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, pause]);

  return displayText;
};

const Typewriter = ({ text, speed, pause }) => {
  const displayText = useTypewriter(text, speed, pause);
  return <p id="typewriter">{displayText}</p>;
};

export default Typewriter;