import { useState } from "react";
import Button from "./components/Button"; // ✅ Button must be imported
import "./App.css";

function App() {
  /*
    useState creates a state variable `count`
    and a function `setCount` to update it.
    Initial value is 0.
  */
  const [count, setCount] = useState(0);

  /*
    This function updates the count.
    setCount triggers a re-render.
  */
  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      {/* 
        Button component receives:
        - handleClick function
        - text for the button
        - children JSX (h1 element)
      */}
      <Button handleClick={handleClick} text="Click Me">
        <h1>Count: {count}</h1>
      </Button>
    </div>
  );
}

export default App;
