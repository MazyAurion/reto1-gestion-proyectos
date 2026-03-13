import React from "react";

function Home() {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Bienvenido al sistema de gestión de proyectos.</p>

      <div className="cards">
        <div className="card">Módulo de proyectos</div>
        <div className="card">Módulo de tareas</div>
        <div className="card">Módulo de usuarios</div>
      </div>
    </div>
  );
}

export default Home;