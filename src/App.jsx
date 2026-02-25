import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [spellOn, setSpellOn] = useState(false);
  const [error, setError] = useState("");

  const [spellInput, setSpellInput] = useState("");
  const [spells, setSpells] = useState([]);

  const increment = () => {
    setCount((prev) => prev + 1);
    setError("");
  };

  const decrement = () => {
    if (count > 0) {
      setCount((prev) => prev - 1);
      setError("");
    } else {
      setError("cannot go below 0");
    }
  };

  const reset = () => {
    setCount(0);
    setError("");
  };

  const toggleSpell = () => setSpellOn((prev) => !prev);

  const addSpell = () => {
    const trimmed = spellInput.trim();

    if(!trimmed){
      setError("No Empty Strings");

      return;
    }

    setSpells((prev) => prev.concat(trimmed));
    setSpellInput("");
    setError("");
  };


  const removeSpell = (indexToRemove) => {
    setSpells((prev) => {
      const before = prev.slice(0, indexToRemove);
      const after = prev.slice(indexToRemove + 1);
      return before.concat(after);
    });
  };


  return (
    <>
      <h1 
      style={{fontStyle: spellOn ? "italic" : "normal", color: spellOn ? "purple" : "white",}}>State Sorcery</h1>
      <h4 style={{ color: "red" }}>{error}</h4>

      <div className="card">
        <h2>Count: {count}</h2>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={increment}>+1</button>
          <button onClick={decrement}>-1</button>
          <button onClick={reset}>Reset</button>
          <button onClick={toggleSpell}>Toggle Spell: {spellOn ? "ON" : "OFF"}</button>
        </div>
        <hr style={{ margin: "18px 0" }} />

        <h2>Spell List</h2>

        <h2>Spell count {spells.length}</h2>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
          <input
            value={spellInput}
            onChange={(e) => setSpellInput(e.target.value)}
            placeholder="Enter a spell..."
          />
          <button onClick={addSpell}>Add</button>
        </div>

        <ul style={{ marginTop: "12px", textAlign: "left" }}>
          {spells.map((spell, i) => (
            <li key={`${spell}-${i}`}>
              <span>{spell}</span>
              <button onClick={() => removeSpell(i)}>Remove</button>
            </li>
          ))}
        </ul>

        <p>{spells.length === 0}No spells</p>
      </div>
    </>
  );
}

export default App;
