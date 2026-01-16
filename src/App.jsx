import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import NavBar from "./components/Navbar";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import InfiniteScrollProducts from "./components/InfiniteScrollProducts";

function App() {

  return (
    <>
      <NavBar/>
      <Routes>  
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>} />
        <Route path="/products/:id" element={<ProductDetails/>} />
        <Route path="/infinite-products" element={<InfiniteScrollProducts/>}/>
      </Routes>
    </>
  )
}

export default App
