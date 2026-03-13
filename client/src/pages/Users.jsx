import React, { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadUsers = () => {
    fetch("http://localhost:3001/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error al cargar usuarios:", error));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !role.trim()) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const userData = { name, email, role };

    if (editingId === null) {
      fetch("http://localhost:3001/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      })
        .then((response) => response.json())
        .then(() => {
          loadUsers();
          resetForm();
        })
        .catch((error) => console.error("Error al agregar usuario:", error));
    } else {
      fetch(`http://localhost:3001/users/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      })
        .then((response) => response.json())
        .then(() => {
          loadUsers();
          resetForm();
        })
        .catch((error) => console.error("Error al actualizar usuario:", error));
    }
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setRole(user.role);
    setEditingId(user.id);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("¿Seguro que deseas eliminar este usuario?");
    if (!confirmDelete) return;

    fetch(`http://localhost:3001/users/${id}`, {
      method: "DELETE"
    })
      .then((response) => response.json())
      .then(() => {
        loadUsers();
        if (editingId === id) {
          resetForm();
        }
      })
      .catch((error) => console.error("Error al eliminar usuario:", error));
  };

  return (
    <div>
      <h1>Usuarios</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Rol"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button type="submit">
          {editingId === null ? "Agregar usuario" : "Actualizar usuario"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancelar
          </button>
        )}
      </form>

      <ul className="list">
        {users.map((user) => (
          <li key={user.id} className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p><b>Rol:</b> {user.role}</p>

            <div className="actions">
              <button onClick={() => handleEdit(user)}>Editar</button>
              <button onClick={() => handleDelete(user.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;