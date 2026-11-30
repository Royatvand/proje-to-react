import React from "react";

function Productitems() {
  return (
    <>
      <div>
        <div className="bg-blue-400 h-80 w-75 mt-15 rounded shadow">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
            alt=""
            className="w-full h-48 object-cover p-5"
            px-4
          />
          <h2 className="text-right text-lg">mobiles</h2>
          <p className="line-clamp-2 text-right  ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet
            voluptatibus hic quibusdam, omnis quae illum.
          </p>
          <button>دریافت اطلاعات بیشتر</button>
        </div>
      </div>
    </>
  );
}

export default Productitems;
