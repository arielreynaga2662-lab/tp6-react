function Card({ Titulo, Descripcion, Imagen, Precio }) {
  return (
    <div className="Card">
      <img src={Imagen} alt={Titulo} />
      <div className="info">
        <h3>{Titulo}</h3>
        <p>{Descripcion}</p>
        <p>Precio: {Precio}</p>
      </div>
    </div>
  );
}

export default Card;