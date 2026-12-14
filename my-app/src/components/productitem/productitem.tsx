
import type { IProductRating } from "../../types/servers";

type TProductitem = IProductRating;

function Productitem({ title, price, description, image }: TProductitem) {
  return (
    <div className="shadow border rounded pb-2">
      <img src={image} alt={title} className="rounded-t" />

      <div className="flex justify-between px-4 mt-2">
        <h3 className="line-clamp-1 font-bold w-52">
          {title}
        </h3>

        <span className="font-bold">{price}$</span>
      </div>

      <div className="px-4 mt-1">
        <p className="line-clamp-2 text-left text-gray-400">
          {description}
        </p>
      </div>
    </div>
  );
}

export default Productitem;
