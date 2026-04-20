import { useState } from "react";

export default function TodoInput({ addTodo }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    addTodo(input);
    setInput("");
  };

  return (
    <div style={styles.box}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task..."
        style={styles.input}
      />
      <button onClick={handleAdd} style={styles.button}>
        Add
      </button>
    </div>
  );
}

const styles = {
  box: {
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "200px",
  },
  button: {
    padding: "10px 15px",
    marginLeft: "10px",
    cursor: "pointer",
  },
};