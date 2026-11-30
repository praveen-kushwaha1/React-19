import React, { useEffect, useState } from "react";

/*
=========================================================
PR-004: REACT useEffect HOOK
=========================================================

Topics Covered:
1. What is useEffect?
2. Why do we use useEffect?
3. useEffect syntax
4. useEffect with dependency array
5. Side effects in React
6. Updating document.title dynamically
7. Understanding when useEffect executes

=========================================================
*/

export const UseEffect = () => {
  // 1. Declare state variable
  // Initial counter value is 0.
  const [counter, setCounter] = useState(0);

  /*
  ---------------------------------------------------------
  2. useEffect Hook
  ---------------------------------------------------------

  useEffect is used to handle side effects in React.

  Examples of side effects:
  - Updating document title
  - Calling APIs
  - Setting timers
  - Adding event listeners

  Syntax:

  useEffect(() => {
      // Side effect logic
  }, [dependencies]);

  ---------------------------------------------------------
  */

  useEffect(() => {
    // Runs after the component renders when counter changes.
    console.log("useEffect is executed");

    // Dynamically update browser tab title.
    //document.title = `Counter: ${counter}`;
    document.title = counter;
  }, [counter]);

  /*
  ---------------------------------------------------------
  3. Event Handler Functions
  ---------------------------------------------------------
  */

  // Increase counter by 1.
  const handleIncrease = () => {
    setCounter((previousCounter) => previousCounter + 1);
  };

  // Decrease counter by 1.
  const handleDecrease = () => {
    setCounter((previousCounter) => previousCounter - 1);
  };

  // Reset counter to 0.
  const handleReset = () => {
    setCounter(0);
  };

  /*
  ---------------------------------------------------------
  4. JSX - UI Rendering
  ---------------------------------------------------------
  */

  return (
    <div>
      <h1>React useEffect Example</h1>

      <h2>Counter: {counter}</h2>

      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleDecrease}>Decrease</button>
      <button onClick={() => setCounter(counter + 1)}>Increase</button>

      <button onClick={() => setCounter(counter - 1)}>Decrease</button>

      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default UseEffect;
