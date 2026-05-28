import './App.css';
import { useEffect, useState } from "react";
// import { supabase } from "./supabase";

export default function App() {
  // ===== STATE =====
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [darkMode, setDarkMode] = useState(false); //dark mode
  const [toast, setToast] = useState("");
  const [filter, setFilter] = useState("all"); //filtering array
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

   // ===== FILTER TASKS =====
  const filteredTasks = tasks.filter((t) => { //data drived from other state
    if (filter === "active") return !t.completed; 
    if (filter === "completed") return t.completed;
    return true;
  })

    // ===== TOAST =====
  const showToast = (message) =>{
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 2000);
  };

//   const fetchTasks = async () => {
//   const { data, error } = await supabase
//     .from("tasks")
//     .select("*")
//     .order("created_at", { ascending: false });

//   if (error) {
//     console.log(error);
//   } else {
//     setTasks(data);
//   }
// };

// useEffect(() => {
//   const loadTasks = async () => {
//     await fetchTasks();
//   };

//   loadTasks();
// }, []);

  // ===== SAVE TO LOCALSTORAGE (whenever tasks change) =====
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ===== ADD TASK =====
  const addTask = async () => {
  if (!task.trim()) return;

  const newTask = {
    text: task,
    completed: false,
  };

  setTasks([newTask, ...tasks]);  //simpan task lama, add task baru
  setTask("");
  showToast("Task Added ✅");
};

  // ===== DELETE TASK =====
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
    showToast("Task Deleted ❌");
  };

  // ===== TOGGLE COMPLETE =====
  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
    showToast("Task Completed 👏");
  };

  // ===== START EDIT =====
  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text);
  };

  // ===== SAVE EDIT =====
  const saveEdit = () => {
    const updated = [...tasks];
    updated[editIndex].text = editText;
    setTasks(updated);
    setEditIndex(null);
    setEditText("");
    showToast("Task Updated ✏️");
  };

  return (
  <div className={darkMode ? "container dark" : "container"}>   
  <div className="todo-card">
      <h1>✨My To-Do App</h1>

      <button
      className="dark-mode-btn"
      onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("active")}>
          Active
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      <div className="input-section">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a task..."
        />

        <button onClick={addTask}>
          Add
        </button>
      </div>

      <ul>
        {filteredTasks.map((t) => {
          const originalIndex = tasks.indexOf(t);
          
          return (
          <li key={originalIndex} className="task-item">
            <div className="task-left">
              <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleComplete(originalIndex)}
            />
            
            {editIndex === originalIndex ? (
              <input
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="edit-input"
              />
            ) : (
            <span className={t.completed ? "completed" : ""}>
              {t.text}
            </span>
          )}
        </div>

        <div className="task-buttons">
          {editIndex === originalIndex ? (
            <button onClick={saveEdit}>
              Save
            </button>
          ) : (
            <>
              <button onClick={() => startEdit(originalIndex)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(originalIndex)}
              >
                X
              </button>
            </>
          )}
        </div>

      </li>
    );
  })}
        </ul>

        {toast &&(
          <div className="toast">
            {toast}
          </div>
        )}
  </div>
  </div>
  );
}


