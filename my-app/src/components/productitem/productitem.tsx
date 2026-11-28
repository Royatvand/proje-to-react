function Productitem() {
  return (
    <div className="shadow  border rounded pb-2">
      <img src="" alt="" className="rounded-t" />
      <div className="flex justify-content-between flex-row-reverse px-4 mt-2">
        <h3>عنوان محصول </h3>
        <span>55$</span>
      </div>
      <div className="px-4 mt-1">
        <p className="line-clamp-2 text-right">
         لورم این یک تست می باشد  صرفا  فقط یه تست همین بس بمولا  یووو  یوووو یووووو 
        </p>
      </div>
    </div>
  );
}

export default Productitem;
