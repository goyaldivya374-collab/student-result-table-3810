import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount((prevCount) => prevCount + 1);
  }

  function decrement() {
    setCount((prevCount) => prevCount - 1);
  }

  function increaseByFive() {
    setCount((prevCount) => prevCount + 5);
  }

  return (
    <div className="counter">
      <h2>Counter: {count}</h2>

      <button onClick={increment}>Increase count</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={increaseByFive}>Increase by 5</button>
    </div>
  );
}

export default Counter;
