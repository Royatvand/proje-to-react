import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/home.tsx";
import Store from "./pages/store/store";

import Layout from "./components/layout/Layout.tsx";
import Product from "./pages/product/product.tsx";
import Cart from "./pages/cart/cart.tsx";

function App() {
  return (
  
    

      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path='/product/:id' element={<Product/>}/>
          <Route path="/cart" element={<Cart/>}
        </Routes>
      </Layout>
  
  );
}

export default App;
