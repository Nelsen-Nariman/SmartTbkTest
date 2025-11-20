import { useState } from "react";
import "./styles.css";

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(0);

  function handleInputChange(e) {
    const value = e.target.value;
    if (value === "" || /^\d+$/.test(value)) {
      setInputValue(value);
    }
  }

  function handleInput() {
    if (inputValue === "") return;

    const num = parseInt(inputValue);

    const reversedStr = inputValue.split("").reverse().join("");
    const reversedNum = parseInt(reversedStr);

    const difference = Math.abs(num - reversedNum);

    setResult(difference);
  }

  return (
    <div className="App">
      <div>
        Number:
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter a whole number"
        />
        <button onClick={handleInput}>Submit</button>
      </div>
      <div>Result: {result}</div>
    </div>
  );
}
