import Home from './Paths/Home.jsx';
import Header  from './Paths/Header.jsx';
import CarritoPath  from './Paths/Carrito.jsx';

import React, { createContext, useState } from 'react'
import { Routes, Route} from 'react-router-dom';

import './App.css'

export const contextArrayProducts = createContext([]);
export const contextMoney = createContext();
 

export default function App() {
  
 const [arrayProducts, setArrayProducts] = useState([]);
 const [money, setMoney] = useState(0);
 console.log(arrayProducts)
  return <>
  
   <contextMoney.Provider value={{money, setMoney}}>
   <contextArrayProducts.Provider value={{arrayProducts, setArrayProducts}}>
    
       <Header/>

        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/carrito' element={<CarritoPath/>}></Route>
        </Routes>

     </contextArrayProducts.Provider>
     </contextMoney.Provider>
 
  </>
}


export function Carrito({count, arrayProducts, setArrayProducts}){

    function deleteE(index){
      setArrayProducts(prev => prev.filter((_, i) => i !== index))
    }
    
    return <>
     <h1>{count} al carrito</h1>
     <h1>items: {arrayProducts.map((e, i)=>
      <React.Fragment key={i}>
          {i === 0 ? <br /> : null} <span onClick={()=>deleteE(i)}>{e.name}{" "}</span> <br/>
      </React.Fragment>
    )}</h1>

    </>
  }


export function Product({pName, iName, price, fnct, isClicked}){

  return<>
    <button onClick={fnct} className={`product ${isClicked ? "clicked" : ""}`}>
      <img src={iName} alt="" />
      <h2>{pName + " " + price}</h2>
    </button>
  </>
}

