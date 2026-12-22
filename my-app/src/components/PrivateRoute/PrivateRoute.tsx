import { Navigate, Outlet } from "react-router-dom";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

function PrivateRoute() {
  const { isLogin } = useShoppingCartContext();
  return
   <div>
    {
    isLogin ?<Outlet/>: "redirect"<Navigate to="/"/>
    }
    </div>;
}

export default PrivateRoute;
