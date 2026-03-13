import React, { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  const loadProjects = () => {
    fetch("http://localhost:3001/projects")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const addProject = (e) => {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !status.trim()) {
      alert("Todos los campos son obligatorios");
      return;
    }

    fetch("http://localhost:3001/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        description,
        status
      })
    })
      .then((response) => response.json())
      .then(() => {
        setName("");
        setDescription("");
        setStatus("");
        loadProjects();
      })
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h1>Proyectos</h1>

      <form onSubmit={addProject} className="form">
        <input
          type="text"
          placeholder="Nombre del proyecto"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Estado"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <button type="submit">Agregar proyecto</button>
      </form>

      <ul className="list">
        {projects.map((project) => (
          <li key={project.id} className="card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p><b>Estado:</b> {project.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Projects;