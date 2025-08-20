import { useNavigate } from "react-router-dom"
import "../app.css"
export default function Header(){
   let navigate = useNavigate();
  return <>
    <header className='header'>
    <button onClick={()=>navigate("/")}>inicio</button>
    <button onClick={()=>navigate("carrito")} >carrito</button>
    <button onClick={()=>navigate("xd")} >xd</button>
    </header> 
  </> 
}