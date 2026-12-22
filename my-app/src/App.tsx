
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/home.tsx";
import Store from "./pages/store/store";
import Layout from "./components/layout/Layout.tsx";
import Product from "./pages/product/product.tsx";
import Cart from "./pages/cart/cart.tsx";
import { ShoppingCartContext, ShoppingCartProvider } from "./context/ShoppingCartContext.tsx";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute.tsx";
import login from './pages/login/login';

function App() {
  const {islogin} = ShoppingCartContext
  return (
   
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/product/:id" element={<Product />} />

          <Route path="/login" element={islogn ? <navigate to="/">:<login/>}/>

            <Route element={<PrivateRoute/>}>
              <Route path='/cart' element={<Cart/>}/>
              
            </Route>
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Layout>
   
  );
}

export default App;
