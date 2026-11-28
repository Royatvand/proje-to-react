import Container from "../../components/container/container";
import Productitem from "../../components/productitem/productitem";

function Store() {
  return (
    <div>
      <Container>
        <h1 className="text-right mt-5"> جدید ترین محصولات </h1>
        <div className="grid grid-cols-4 gap-4 mt-4">
          <Productitem />
          <Productitem />
          <Productitem />
          <Productitem />
          <Productitem />
        </div>
      </Container>
    </div>
  );
}

export default Store;
