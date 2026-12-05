import { useEffect, useState } from "react";
import Container from "../../components/container/container";
import Productitem from "../../components/productitem/productitem";
import { Link } from "react-router-dom";
import { getProduct } from "../../services/api";

function Store() { 
  const [Products, setProducts] = useState([])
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
            Products.map(item)=>(
              <Link key={item?.id} to={`/product/${1}`}>
            <Productitem />
          </Link>
            )
          }
         
        
        </div>
      </Container>
    </div>
  );
}

export default Store;
