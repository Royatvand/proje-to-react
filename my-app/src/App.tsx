import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/home.tsx";
import Store from "./pages/store/store";

import Layout from "./components/layout/Layout.tsx";
import Product from "./pages/product/product.tsx";

function App() {
  return (
  
    

      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path='/product/:id' element={<Product/>}/>
          
        </Routes>
      </Layout>
  
  );
}

export default App;
