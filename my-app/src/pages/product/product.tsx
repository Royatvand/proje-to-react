// import { useParams } from "react-router-dom";
import Container from "../../components/container/container";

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
              <img src="" alt="" className="rounded" />
            </div>

            <div>
              <button>add to cart</button>
            </div>
          </div>
        </Container>
      </h1>
    </div>
  );
}

export default Product;
