import { useState, type ChangeEvent } from "react";


function AccionVisual(){
const [usuariId, setUsuarioid] = useState("");
const [usuarinombre, setUsuarionombre] = useState("");
const [usuariemail, setUsuarioemail] = useState("");
const url = "https://jsonplaceholder.typicode.com/users/";

function Gatillo(evento: ChangeEvent<HTMLInputElement>){
setUsuarioid(evento.target.value);

}
function Accion(){
const getValue = ()=>{
fetch(url+usuariId)
.then(res => res.json())
.then(usuarios =>
{
setUsuarionombre(usuarios.name);
setUsuarioemail(usuarios.email);
}
)

};
getValue();
}

return(
<>
<input
type="text"
value={usuariId}
onChange={Gatillo}
></input>
<button onClick={Accion}>Accion</button>
{usuarinombre !== "" && usuariemail !==""?
(
<>  <p>Nombre: {usuarinombre}</p>  
  <p>Correo: {usuariemail}</p>  </>
):(
<>
<p style={{color : "red"}}>Usuario no encontrado</p>
</>
)


}

</>


)




}
export default AccionVisual;