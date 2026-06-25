
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  const handleAddOrUpdate = () => {
    if (task.trim() === "") return;

    if (editIndex !== -1) {
      const updated = [...tasks];
      updated[editIndex] = task;
      setTasks(updated);
      setEditIndex(-1);
    } else {
      setTasks([...tasks, task]);
    }

    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>📝 My To-Do List</h1>

        <div style={styles.inputBox}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter your task..."
            style={styles.input}
          />

          <button onClick={handleAddOrUpdate} style={styles.addBtn}>
            {editIndex !== -1 ? "Update" : "Add"}
          </button>
        </div>

        <ul style={styles.list}>
          {tasks.map((t, i) => (
            <li key={i} style={styles.item}>
              <span>{t}</span>

              <div>
                <button onClick={() => editTask(i)} style={styles.editBtn}>
                  ✏️
                </button>

                <button onClick={() => deleteTask(i)} style={styles.deleteBtn}>
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    fontFamily: "Arial",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    width: "350px",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    color: "#333",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  addBtn: {
    padding: "10px 15px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    background: "#f5f5f5",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editBtn: {
    marginRight: "8px",
    cursor: "pointer",
    border: "none",
    background: "transparent",
    fontSize: "16px",
  },
  deleteBtn: {
    cursor: "pointer",
    border: "none",
    background: "transparent",
    fontSize: "16px",
  },
};

export default App;