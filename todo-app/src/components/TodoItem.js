export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li style={styles.item}>
      <span
        onClick={() => toggleTodo(todo.id)}
        style={{
          cursor: "pointer",
          textDecoration: todo.done ? "line-through" : "none",
          color: todo.done ? "gray" : "black",
        }}
      >
        {todo.text}
      </span>

      <button
        onClick={() => deleteTodo(todo.id)}
        style={styles.btn}
      >
        ❌
      </button>
    </li>
  );
}

const styles = {
  item: {
    display: "flex",
    justifyContent: "space-between",
    width: "300px",
    margin: "10px auto",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  btn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
};