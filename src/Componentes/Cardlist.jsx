import Card from './Card.jsx'
import computadora from '../assets/computadora.png'
import teclado from '../assets/teclado.png'
import mouse from '../assets/mouse.png'
import audiculares from '../assets/audiculares.png'

function Cardlist() {
  return (
    <div>
      <h2>Card</h2>
      <Card
        Titulo="Computadora"
        Descripcion="Computadora de 16GB"
        Imagen={computadora}
        Precio={1230}
      />

      <Card
        Titulo="Teclado Gamer"
        Descripcion="Teclado Gamer/RGB"
        Imagen={teclado}
        Precio={90}
      />

      <Card
        Titulo="Mouse Gamer"
        Descripcion="Mouse Gamer/RGB"
        Imagen={mouse}
        Precio={60}
      />

      <Card
        Titulo="Audiculares"
        Descripcion="Audiculares Gamer/RGB"
        Imagen={audiculares}
        Precio={50}
      />

    </div>
    
  );
}

export default Cardlist;