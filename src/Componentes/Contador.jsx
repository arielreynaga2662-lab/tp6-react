import { useState } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Contador</h2>
      <p style={{ color: contador > 0 ? "green" : "red" }}>{contador}</p>

      <button onClick={() => setContador(contador + 1)}>
        Incrementar
      </button>

      <button
        onClick={() => setContador(contador - 1)}
        disabled={contador === 0}
      >
        Decrementar
      </button>

      <button onClick={() => setContador(0)}>
        Reiniciar
      </button>
    </div>
  );
}

export default Contador;