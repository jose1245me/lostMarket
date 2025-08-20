import { useContext} from "react"
import { contextArrayProducts, contextMoney } from "../App"
import '../app.css'
 
export default function CarritoPath() {
    const {arrayProducts, setArrayProducts} = useContext(contextArrayProducts);
    const {money, setMoney} = useContext(contextMoney) 
    const totalPrice = arrayProducts.reduce((acc, e)=>acc + e.price, 0);
    
    function buyButtonFnct(){
        if(arrayProducts.length > 0){
            if(totalPrice <= money){

                fetch("http://localhost:3000/arrayproducts", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(arrayProducts)
                })
                .then(res=>res.json())
                .then(data => {
                    console.log("response server:", data);
                })
                .catch(err=>{
                    console.log("error", err)
                })

                setMoney(prev=>prev-totalPrice);
                setArrayProducts([])
                alert("compra exitosa");
            } else{
                alert("no tienes suficiente dinero")
            }

        } else{
            alert("no hay articulos en el carrito")
        }
    }

     function deleteE(index){
        setArrayProducts(prev=>prev.filter((_, i) => i !== index))
    }

    function addMoney(event){

        setMoney(prev=>prev + 40000);
        event.target.disabled = true;
        setTimeout(() => {
            event.target.disabled = false;
        }, 2000);

        fetch("http://localhost:3000/addmoney", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({money: money})
        })
        .then(res=>res.json())
        .then((data)=>{
            console.log(data)
        }
    )
        .catch(err=>console.log("error", err))

    }

    return <>
    <div>
        <h1 className="lccc">Dinerox: {" " + money + " "}</h1>
        <button onClick={addMoney}>+ dinerox</button>
    </div>
        {arrayProducts.length !== 0 ? (
            <>
            <ul>
                {arrayProducts.map((e, i) =>
                    <li onClick={()=>deleteE(i)} key={i}>{e.name + " " + e.price}</li>
                )}
            </ul>
            <h4>precio total: {totalPrice}
        </h4>
            </>)
            : <h1>No hay articulos en el carrito</h1>}



        <button onClick={buyButtonFnct}>Comprar</button>
    </>
}