import { useState } from "react";

function StateDemo() {
  const [count, setCount] = useState(0);

  const [name, setName] = useState("");

  return (
    <div className="page">
      <h1>useState Demo</h1>

      <h2>Counter: {count}</h2>

      <button
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>

      <button
        onClick={() => setCount(count - 1)}
      >
        Decrease
      </button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <h3>Hello {name}</h3>
    </div>
  );
}

export default StateDemo;