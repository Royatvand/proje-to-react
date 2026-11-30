import { Route, Routes } from "react-router-dom";

import Header from "./components/header/header.tsx";

import Home from './pages/home/home';
import Store from "./pages/store/store.tsx";


function App() {
  return (
  
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/store" element={<Store/>}/>  
    </Routes>

    </>

  
  )
}

export default App;
