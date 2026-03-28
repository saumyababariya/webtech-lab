import { useState } from "react";

function SimpleCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>Simple Counter</h1>
      <hr />

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default SimpleCounter;