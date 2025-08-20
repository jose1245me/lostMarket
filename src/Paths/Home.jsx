import { useState, useContext } from "react";
import { contextArrayProducts, Carrito, Product } from "../App.jsx";
import "../app.css"
 


export default function Home(){
   const [clickedId, setClickedId] = useState(null); 
   const {arrayProducts, setArrayProducts} = useContext(contextArrayProducts);
   const count = arrayProducts.length;

    function whenClick(id, pr){
    setClickedId(id);
    setArrayProducts(prev=> [...prev, {name: id, price: pr}])
   

  }


  return <>
    <main>
    <div className='divInicio'><h1>inicio</h1><br/><Carrito count={count} arrayProducts={arrayProducts} setArrayProducts={setArrayProducts}/></div>
    <div className='orgDiv'>
      <div className='rellDiv'></div>
      <div className='homeProducts'>
      <Product isClicked={clickedId === "polera"} fnct={()=>whenClick("polera", 10000)} pName={"polera"} price={"10.000"} iName={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTeCJrbjlzJfzkwRQOKntS54DYZWqDNf8uJQ&s"}/>
      <Product isClicked={clickedId === "pantalon"} fnct={()=>whenClick("pantalon", 13000)} pName={"pantalon"} price={"13.000"} iName={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRON8RWUHz3DL6QZzGKJTWy4ianBNP_ijzhAQ&s"}/>
      <Product isClicked={clickedId === "gorro"} fnct={()=>whenClick("gorro", 7000)} pName={"gorro"} price={"7.000"} iName={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsDtvr0oc1inrNT_AxQcjmNnMe__3QgEcS5A&s"}/>
      <Product isClicked={clickedId === "poleron"} fnct={()=>whenClick("poleron", 14000)} pName={"poleron"} price={"14.000"} iName={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcJVESogbrv9kozcwzuENb0JnzCe3Wp97jkA&s"}/>
      <Product isClicked={clickedId === "short"} fnct={()=>whenClick("short", 10000)} pName={"short"} price={"10.000"} iName={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV7kjn1KT-mO2w9DMGg8YESsqaYPB0QsKAtQ&s"}/>
      <Product isClicked={clickedId === "zapatillas"} fnct={()=>whenClick("zapatillas", 45000)} pName={"zapatillas"} price={"45.000"} iName={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZB5cfPOGrmZsZl9SBXI4ZaNuI0aBL4rA1fA&s"}/>
      <Product isClicked={clickedId === "bufanda"} fnct={()=>whenClick("bufanda", 7000)} pName={"bufanda"} price={"7.000"} iName={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-6i7CgAUFCn4nNIqZRdsdZU8dl-4D0dXlkQ&s"}/>
      </div>
    </div>
    </main>
  </>

}