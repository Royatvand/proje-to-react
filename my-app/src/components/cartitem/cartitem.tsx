import Button from "../button/button";

function Cartitem() {
  return (
    <div>
      <div className="flex flex-row-reverse mt-4 border-b pb-2 ">
        <img
          src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=500"
          alt=""
          className="rounded w-28"
        />
        <div className="mr-4">
          <h3 className="text-right">عنوان محصول </h3>
          <div className="mt-2">
            <Button className="mr-2" variant="danger">
              remmove
            </Button>
            <Button variant="primary">+</Button>
            <span className="mx-2">{4}</span>
            <Button variant="primary">-</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cartitem;
