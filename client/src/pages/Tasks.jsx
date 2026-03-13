import React, { useEffect, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("");
  const [projectId, setProjectId] = useState("");
  const [userId, setUserId] = useState("");

  const loadTasks = () => {
    fetch("http://localhost:3001/tasks")
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim() || !status.trim() || !projectId.trim() || !userId.trim()) {
      alert("Todos los campos son obligatorios");
      return;
    }

    fetch("http://localhost:3001/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        status,
        project_id: projectId,
        user_id: userId
      })
    })
      .then((response) => response.json())
      .then(() => {
        setTitle("");
        setStatus("");
        setProjectId("");
        setUserId("");
        loadTasks();
      })
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h1>Tareas</h1>

      <form onSubmit={addTask} className="form">
        <input
          type="text"
          placeholder="Título de la tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Estado"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <input
          type="number"
          placeholder="ID del proyecto"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
        />

        <input
          type="number"
          placeholder="ID del usuario"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <button type="submit">Agregar tarea</button>
      </form>

      <ul className="list">
        {tasks.map((task) => (
          <li key={task.id} className="card">
            <h3>{task.title}</h3>
            <p><b>Estado:</b> {task.status}</p>
            <p><b>Proyecto:</b> {task.project_id}</p>
            <p><b>Usuario:</b> {task.user_id}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;