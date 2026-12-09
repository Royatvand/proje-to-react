import { useEffect, useState } from "react";
import Container from "../../components/container/container";
import Productitem from "../../components/productitem/productitem";
import { Link } from "react-router-dom";
import { getProduct } from "../../services/api";
import type { IProductRating } from "../../types/servers";

function Store() { 
  const [Products, setProducts] = useState<IProductRating[]>([])
  useEffect(()=>{
      getProduct().then(result=>{
          setProducts(result)
      })
      //ریزالت همون دیتا که از ای پی ای ریترن  کردیم 
  },[])
  return (
    <div>
      <Container>
        <h1 className="text-right mt-5"> جدید ترین محصولات </h1>
        <div className="grid grid-cols-4 gap-4 mt-4">
          {
            Products.map((item)=>(
              <Link key={item.id} to={`/product/${item.id}`}>
            <Productitem  {...item}/>
          </Link>
            ))
          }
         
        
        </div>
      </Container>
    </div>
  );
}

export default Store;
