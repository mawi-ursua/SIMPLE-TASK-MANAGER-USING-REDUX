import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, deleteTask } from "./taskSlice";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);

  const handleAddTask = () => {
    if (task.trim() === "") {
      alert("Task cannot be empty");
      return;
    }

    dispatch(addTask(task));
    setTask("");
  };

  const handleDelete = (index) => {
    dispatch(deleteTask(index));
  };

  return (
    <div className="container">
      <h1>Redux Task App</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            {item}

            <button
              className="delete-btn"
              onClick={() => handleDelete(index)}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
