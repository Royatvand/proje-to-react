import { Route, Routes } from "react-router-dom";


import Home from "./pages/home/home";
import Store from "./pages/store/store.tsx";
import Product from "./pages/product/product.tsx";
import Layout from "./components/layout/Layout.tsx";

function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/Product/:id" element={<Product />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
