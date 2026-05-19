import { useState } from "react";
import Card from "./Card.jsx";
import ComputadoraGamer from '../assets/ComputadoraGamer.png';
import AudifonosGamer from '../assets/AudifonosGamer.png';
import Remera from '../assets/Remera.png';
import Zapatillas from '../assets/Zapatillas.png';
import Libro from '../assets/Libro.png';
import Lampara from '../assets/Lampara.png';

const productos = [
  { id: 1, nombre: "Computadora Gamer", precio: 1230, categoria: "Electrónica", enStock: true, imagen: ComputadoraGamer },
  { id: 2, nombre: "Auriculares Gamer", precio: 89, categoria: "Electrónica", enStock: false, imagen: AudifonosGamer },
  { id: 3, nombre: "Remera", precio: 25, categoria: "Ropa", enStock: true, imagen: Remera },
  { id: 4, nombre: "Zapatillas", precio: 120, categoria: "Ropa", enStock: true, imagen: Zapatillas },
  { id: 5, nombre: "Libro React", precio: 45, categoria: "Libros", enStock: false, imagen: Libro },
  { id: 6, nombre: "Lámpara", precio: 60, categoria: "Hogar", enStock: true, imagen: Lampara },
];

function ProductoLista() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  const [soloEnStock, setSoloEnStock] = useState(false);

  const productosFiltrados = productos
    .filter((p) =>
      categoriaSeleccionada === "Todas" ? true : p.categoria === categoriaSeleccionada
    )
    .filter((p) => (soloEnStock ? p.enStock : true));

  return (
    <div>
      <h2>Lista de Productos</h2>

      <select
        value={categoriaSeleccionada}
        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
      >
        <option value="Todas">Todas</option>
        <option value="Electrónica">Electrónica</option>
        <option value="Ropa">Ropa</option>
        <option value="Libros">Libros</option>
        <option value="Hogar">Hogar</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={soloEnStock}
          onChange={(e) => setSoloEnStock(e.target.checked)}
        />
        Solo en stock
      </label>

      {productosFiltrados.length === 0 ? (
        <p>No hay productos</p>
      ) : (
        productosFiltrados.map((producto) => (
          <Card
            key={producto.id}
            Titulo={producto.nombre}
            Descripcion={producto.categoria}
            Precio={producto.precio}
            Imagen={producto.imagen}
          />
        ))
      )}
    </div>
  );
}

export default ProductoLista;