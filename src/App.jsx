import Home from "./Home"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Nav from "./Components/Nav"
import Productlist from "./Pages/ProductList"
import ProductDetail from "./Pages/ProductDetail"
import Listview from "./Pages/ListView"
import { CartProvider } from "./Pages/CartContext"


function App() {
  return (
    <>
       <CartProvider>
        <BrowserRouter>
        <Nav />
        <Routes>

          {/* <Route path="/" element={<Home />} /> */}
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/" element={<Productlist />} />
          <Route path="/listview" element={<Listview />} />

        </Routes>

      </BrowserRouter></CartProvider>
      
    </>
  )
}

export default App
