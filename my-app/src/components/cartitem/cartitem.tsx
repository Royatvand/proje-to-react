import { useEffect, useState } from "react";
import Button from "../button/button";
import { getProduct } from "../../services/api";
import type { IProduct } from "../../types/servers";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

interface ICartitem {
  id: number;
  qty: number;
}

function Cartitem({ id, qty }: ICartitem) {
  const [product, setProduct] = useState<IProduct>();
  const {
    handleDecreaseProductQty,
    handleIncreaseProductQty,
    handelRemoveProduct,
  } = useShoppingCartContext();

  useEffect(() => {
    getProduct(id).then((data) => {
      setProduct(data);
    });
  }, []);

  return (
    <div>
      <div className="flex flex-row-reverse mt-4 border-b pb-2 ">
        <Link to={`/product/${id}`}>
        <img src={product?.image} alt="" className="rounded w-28" />
        </Link>
 
        <div className="mr-4">
          <h3 className="text-right"> {product?.title} </h3>
          <div className="mt-2">
            <Button onClick={()=>handleDecreaseProductQty(id)} className="mr-2" variant="danger">
              remove
            </Button>
            <Button  onClick={()=>handleIncreaseProductQty(id)} variant="primary" >+</Button>
            <span className="mx-2">{qty}</span>
            <Button onClick={()=>handleDecreaseProductQty(id)} variant="primary">-</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cartitem;
