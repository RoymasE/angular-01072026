import './App.css'
import Conexion from './modulo/conexionf';
import Mapa from './modulo/tiendalocal';

function App() {
  const cursos = [
    {id: 1, nombre: 'Matematica'},
    {id: 2, nombre: 'Inglés'}
  ]
   return (
    <>
 <Mapa></Mapa>
    </>
  )
}

export default App
