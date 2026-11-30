import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="bg-amber-500">
      <ul className="flex gap-3 h-20 justify-end items-center mr-4 ">

         <li className="order-1">
          <Link to="/">خانه</Link>
        </li>

        <li>
          <Link to="/store">فروشگاه</Link>
        </li>

      </ul>

      <div>
        <button>سبد خرید</button>
      </div>
    </div>
  );
}

export default Header;