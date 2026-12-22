import { Link } from "react-router-dom";
import Container from "../container/container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

function Navbar() {
  const { cartQty  , handellogout} = useShoppingCartContext();
  return (
    <div className="h-8 border-b shadow  flex  items-center ">
      <Container>
        <div className="flex justify-between flex-row-reverse items-center">
          <ul className="flex gap-4 flex-row-reverse">

            <li className="ml-4">
              <Link to="/">خانه</Link>
            </li>

            <li className="ml-4" >
              <Link to="/store">فروشگاه</Link>
            </li>

          </ul>

          <div>
            <Button onclick{handellogout}></Button>
            <Link to="/cart" className="relative">
            <button>سبد خرید</button>
            <span className="absolute w-8 h-8 bg-red-700 flex justify-center items-center rounded-full text-white -top-3 -right-6">{cartQty !== 0 ? cartQty :""}</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Navbar;
