import { useState } from "react";

function ContactoFormulario() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ nombre, email, mensaje });
    setNombre("");
    setEmail("");
    setMensaje("");
  };

  const formularioValido = nombre !== "" && email !== "" && mensaje !== "";

  return (
    <div>
      <h2>Contacto</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="nombre">Nombre:</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="mensaje">Mensaje:</label>
          <textarea
            id="mensaje"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />
        </div>

        <button type="submit" disabled={!formularioValido}>
          Enviar
        </button>
      </form>

      <div>
        <h3>Preview</h3>
        <p><strong>Nombre:</strong> {nombre || "–"}</p>
        <p><strong>Email:</strong> {email || "–"}</p>
        <p><strong>Mensaje:</strong> {mensaje || "–"}</p>
      </div>
    </div>
  );
}

export default ContactoFormulario;