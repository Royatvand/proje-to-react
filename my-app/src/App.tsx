import { Route, Routes } from "react-router-dom";
import Home from './pages/home/home.tsx';
import Header from "./components/header/header.tsx";

function App() {
  return (
  
    <>
    <Header/>
    <Routes>
      <Route path='/home' Component={<Home/>}/>
      
    </Routes>

    </>

  
  )
}

export default App;
