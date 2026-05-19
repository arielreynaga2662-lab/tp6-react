import './App.css'
import Header from './Componentes/header.jsx'
import Footer from './Componentes/Footer.jsx'
import Cardlist from './Componentes/Cardlist.jsx'
import Contador from './Componentes/Contador.jsx'
import ContactoFormulario from './Componentes/ContactoFormulario.jsx'
import ProductoLista from './Componentes/ProductoLista.jsx'
import TodoApp from './Componentes/TodoApp.jsx'


function App() {
  return (
    <>
      <Header />
      <Cardlist />
      <Contador />
      <ContactoFormulario />  
      <ProductoLista />
      <TodoApp />
      <Footer />
    </>
  );
}

export default App;
