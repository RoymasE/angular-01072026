

function AccionVisualizar(){
const lista = [
{id:"1",nombre: "Laptop Pro 1", precio:120, disponible: true},
{id:"2",nombre: "Laptop Pro 2", precio:100, disponible: false},
{id:"3",nombre: "Laptop Pro 3", precio:111, disponible: true},
{id:"4",nombre: "Laptop Pro 4", precio:200, disponible: true},
{id:"5",nombre: "Laptop Pro 5", precio:230, disponible: true}
];

    return(<>

{lista.map( c => (
c.disponible &&(
    <><p>Nombre: {c.nombre}- Precio: {c.precio}</p></>
)



))}





{lista.map(c => (<><p>Nombre: {c.nombre}- Precio: {c.precio}</p></>))}



    </>)
} export default AccionVisualizar;