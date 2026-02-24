import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import "./components/styles.css"
import Product from "./components/Product"
import Login from "./components/Login"
import Cart from "./components/Cart"
import Products1 from "./components/Products1"
import Signup from "./components/Signup"
import Admin from "./components/Admin"
function App(){
  return(<>
  <HashRouter>
  <Routes>
    <Route path="/"element={<Home/>}/>
    <Route path="products" element={<Products1/>}/>
    <Route path="Login" element={<Login/>}/>
    <Route path="Cart" element={<Cart/>}/>
    <Route path="Signup" element={<Signup/>}/>
    <Route path="Admin" element={<Admin/>}/>
  </Routes>
  
    </HashRouter>
  
  
  </>)
}export default App