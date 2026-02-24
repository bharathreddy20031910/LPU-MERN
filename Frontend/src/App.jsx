import React, { useCallback }  from "react";
import Props from "./props/Props";
import UseState from "./Hooks/UseState";
// import Cart from "./Hooks/Cart";
import Useref from "./Hooks/Useref";
import UseReftimer from "./Hooks/UseReftimer";
import {BrowserRouter , Routes , Route} from "react-router-dom"
// import Product from "./Products/Product";
// import ProductList from "./Products/ProductList";
import UseMemo from "./Hooks/UseMemo";
import UseCallback from "./UseCallback";
import ProductsCart from "./ProductsCart";
import UseSearch from "./Hooks/UseSerch";
import UseLayout from "./Hooks/UseLayout";
import UseSearchParams from "./assets/UseSearchParams";
import Login2 from "./assets/Login2";


//  class App extends React.Component{
// constructor(){
//   super();
//   this.state={
//     users:[]
//   }
// }

// fetchUsers=()=>{
//   fetch("https://jsonplaceholder.typicode.com/users")
//   .then(res=>res.json())
//   .then(data=>this.setState({users:data}))
// }

//   render(){
//     return(
//       <>
//       <h1>Welcome</h1>
//       <Props users={this.state.users} onFetch={this.fetchUsers} />
//       </>
//     )
//   }
//  }

const App =()=>{

  
  const products = [
    {id:1, name:"Mobile", price:10000 , qty:1},
    {id:2, name:"Laptop", price:100000 , qty:1},
    {id:3, name:"TeleVision", price:20000 , qty:1},
    {id:4, name:"Tablet", price:40000 , qty:1}
  ]

  return(
    <>
    {/* <UseState/> */}
    {/* <Cart/> */}
    {/* <Useref/> */}
    {/* <UseReftimer/> */}
<BrowserRouter>
<Routes>
  {/* <Route path="/products" element={<Product/>}/> */}
    {/* <Route path="/memo" element={<UseMemo/>}/> */}
    {/* <Route path="/products/:id" element={<ProductList/>}/> 
     <Route path="/login" element={<Login/>}/>  */}
{/* <Route path="/callback" element={<UseCallback/>}/> */}
    {/* <Route path="/pro" element={<ProductsCart products={products}/>}/> */}
     {/* <Route path="/" element={<UseSearchParams/>}/> */}
     {/* <Route path="/" element={<UseLayout/>}/> */}
        <Route path="/" element={<Login2/>}/>
</Routes>
</BrowserRouter>
    </>
  )
}

 export default App