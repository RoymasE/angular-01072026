import { useState, type ChangeEvent } from "react";
import axios from 'axios';



function Visualcomponent(){
    const [usuarioID, setUsuarioid] = useState("");
const [usuarioNombre, setUsuarionombre] = useState("");
const [usuarioEmail, setUsuarioemail] = useState("");
const url = "https://jsonplaceholder.typicode.com/users/";

function Gatillo(valor : ChangeEvent<HTMLInputElement>){
setUsuarioid(valor.target.value);

}
function Accion(){
const GetValor = async()=>{
const response = await axios.get(url+usuarioID);
setUsuarionombre(response.data.name);
setUsuarioemail(response.data.email);
};


GetValor();
}

 return (   <>
    <input
type="number"
value={usuarioID}
onChange={Gatillo}
></input>
<button onClick={Accion}>Accionar</button>



{usuarioNombre !== "" && usuarioEmail !== "" ?
(
<>
<p>Nombre: {usuarioNombre}</p>
<p>Correo: {usuarioEmail}</p>
</>

):(
<p style={{color : "red"}}>Usuario no encontrado</p>

)


};








    </>)
}
export default Visualcomponent;
