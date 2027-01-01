import { Routes, Route } from "react-router";
import Products from "./pages/Products";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Layout from "./pages/Layout";
import ProductDetails from "./pages/ProductDetails";
import CartContent from "./pages/CartContent";
import { Cart } from "./Cart";
import { useState } from "react";
import type { CartLine } from "./types";

function App() {
  const [cart, setCart] = useState<CartLine[]>([]);
  return (
    <Cart value={{ cart, setCart }}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/products" element={<Products />} />
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartContent />} />
        </Route>
      </Routes>
    </Cart>
  );
}

export default App;
