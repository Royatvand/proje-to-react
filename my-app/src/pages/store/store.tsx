import React from "react";
import Productitems from "../../components/productitems/productitems";

function Store() {
  return (
    <>
      <div>محصولات فروشگاه </div>
      <div className="flex justify-center gap-3  flex-wrap">
        <Productitems />
        <Productitems />
        <Productitems />
        <Productitems />
        <Productitems />
        <Productitems />
        <Productitems />
        <Productitems />
      </div>
    </>
  );
}

export default Store;
