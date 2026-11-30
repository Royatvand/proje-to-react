import React from "react";
import Productitems from "../../components/productitems/productitems";
import { Link } from "react-router-dom";

function Store() {
  return (
    <>
      <div>محصولات فروشگاه</div>

      <div className="flex justify-center gap-3 flex-wrap">
        <Link to={`/Product/${1}`}><Productitems /></Link>
        <Link to={`/Product/${2}`}><Productitems /></Link>
        <Link to={`/Product/${3}`}><Productitems /></Link>
        <Link to={`/Product/${4}`}><Productitems /></Link>
        <Link to={`/Product/${5}`}><Productitems /></Link>
        <Link to={`/Product/${6}`}><Productitems /></Link>
        <Link to={`/Product/${7}`}><Productitems /></Link>
        <Link to={`/Product/${8}`}><Productitems /></Link>
      </div>
    </>
  );
}

export default Store;