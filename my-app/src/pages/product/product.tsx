// import { useParams } from "react-router-dom";
import Container from "../../components/container/container";
import Button from "../../components/button/button.tsx";
function Product() {
  //   const params = useParams();
  return (
    <div>
      <h1>
        <Container>
          <div className="h-96 shadow mt-4 grid-cols-12">
            <div className=" col-span-10 p-4">
              <h1>عنوان محصول </h1>
              <div>
                <p className="text-right">قیمت :25$</p>
                <p className="text-right">
                  Lorem ipsum dolor sit.lorem4 Lorem ipsum dolor sit.lorem4Lorem
                  ipsum dolor sit.lorem4Lorem ipsum dolor sit.lorem4
                </p>
              </div>
            </div>
            <div className=" w-24 col-span-2 p-4 bg-sky-200">
              <img src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=500" alt="" className="rounded" />
            </div>

            <Button variant="primary" className="mt-2 w-full !py-4" >ADD TO CART</Button>
          </div>
        </Container>
      </h1>
    </div>
  );
}

export default Product;
