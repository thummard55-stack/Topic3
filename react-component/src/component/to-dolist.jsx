
import { useReducer, useState } from "react";

function reducer(state, action) {
  if (action.type === "ADD") {
    return [...state, action.task];
  }

  if (action.type === "DELETE") {
    return state.filter((_, i) => i !== action.index);
  }

  return state;
}

function Todo() {
  const [tasks, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");

  return (
    <div style={{textAlign:"center"}}>
      <h2>To-Do List</h2>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={() => {
        if (!input.trim()) return;
        dispatch({ type: "ADD", task: input });
        setInput("");
      }}>
        Add
      </button>

      {tasks.map((task, index) => (
        <p key={index}>
          {task}
          <button onClick={() =>
            dispatch({ type: "DELETE", index })
          }>
            Delete
          </button>
        </p>
      ))}
    </div>
  );
}

export default Todo;
