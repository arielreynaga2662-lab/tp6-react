import { useState } from "react";

function TodoApp() {
  const [input, setInput] = useState("");
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {
    if (input.trim() === "") return;
    setTareas([...tareas, { id: Date.now(), texto: input, completada: false }]);
    setInput("");
  };

  const toggleTarea = (id) => {
    setTareas(tareas.map((t) =>
      t.id === id ? { ...t, completada: !t.completada } : t
    ));
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  const pendientes = tareas.filter((t) => !t.completada).length;

  return (
    <div>
      <h2>To-Do App</h2>
      <p>Tareas pendientes: {pendientes}</p>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && agregarTarea()}
        placeholder="Nueva tarea..."
      />
      <button onClick={agregarTarea}>Agregar</button>

      {tareas.length === 0 ? (
        <p>No hay tareas</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tareas.map((t) => (
            <li key={t.id} style={{ margin: "8px 0" }}>
              <span
                onClick={() => toggleTarea(t.id)}
                style={{
                  cursor: "pointer",
                  textDecoration: t.completada ? "line-through" : "none",
                  color: t.completada ? "#888" : "inherit",
                  marginRight: "12px",
                }}
              >
                {t.texto}
              </span>
              <button onClick={() => eliminarTarea(t.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoApp;