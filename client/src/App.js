import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Users from "./pages/Users";
import "./styles/global.css";

function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">
          <h2>Project Manager</h2>
          <div className="nav-links">
            <Link to="/">Inicio</Link>
            <Link to="/projects">Proyectos</Link>
            <Link to="/tasks">Tareas</Link>
            <Link to="/users">Usuarios</Link>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
