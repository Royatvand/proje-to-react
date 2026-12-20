import { useParams } from "react-router-dom";
import Container from "../../components/container/container";
import Button from "../../components/button/button.tsx";
import { useEffect } from "react";
import { singleProduct } from "../../services/api.ts";
import { useState } from 'react';
import type { IProduct } from "../../types/servers.ts";
import { useShoppingCartContext } from "../../context/ShoppingCartContext.tsx";

function Product() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<IProduct>();
  const {
    handleDecreaseProductQty,
    handleIncreaseProductQty,
    handelRemoveProduct,
    getProductQty
  } = useShoppingCartContext();

  useEffect(() => {
    singleProduct(params.id as string).then((data) => {
      setProduct(data);
    });
  }, [params.id]);

  return (
    <div>
      <h1>
        <Container>
          <div className="h-96 shadow mt-4 grid-cols-12">
            <div className=" col-span-10 p-4">
              <h1>{product?.title}</h1>
              <div>
                <p className="text-right">{product?.price}</p>
                <p className="text-right">
                  {product?.description}
                </p>
              </div>
            </div>
            <div className=" w-24 col-span-2 p-4 bg-sky-200">
              <img src={product?.image} alt="" className="rounded" />
            </div>

            {getProductQty(parseInt(params.id as string)) === 0 ? (
              <Button
                onClick={() => handleIncreaseProductQty(parseInt(params.id as string))}
                variant="primary"
                className="mt-2 w-full py-4"
              >
                ADD TO CART
              </Button>
            ) : (
              <>
                <span className="flex justify-content-center items-center">
                  {getProductQty(parseInt(params.id as string))}
                </span>
                
                <div className="grid grid-cols-3">
                  <Button
                    onClick={() => handleIncreaseProductQty(parseInt(params.id as string))}
                    variant="primary"
                    className="mt-2 w-full py-4"
                  >
                    +
                  </Button>

                  <Button
                    variant="primary"
                    className="mt-2 w-full py-4"
                    onClick={() => handleDecreaseProductQty(parseInt(params.id as string))}
                  >
                    -
                  </Button>

                     <Button
                    variant="danger"
                    className="mt-2 w-full py-4"
                    onClick={() => handelRemoveProduct(parseInt(params.id as string))}
                  >
                    حذف
                  </Button>
                </div>
              </>
            )}
          </div>
        </Container>
      </h1>
    </div>
  );
}

export default Product;
