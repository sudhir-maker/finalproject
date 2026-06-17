import { useEffect, useState } from "react";

function EffectDemo() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString()
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page">
      <h1>useEffect Demo</h1>

      <h2>{time}</h2>
    </div>
  );
}

export default EffectDemo;