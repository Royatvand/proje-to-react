import { useState } from "react"

export function useLocalSrorage<T> (key:string , initialvalue :T){
    const [value, setValue] = useState<T >(){
        let localCart = localStorage.getItem("cartItems");

        if(localCart != null)return Json.parse(localCart);
        else{
            return initialvalue;
        }
    }

    useEffect((=>{
        localStorage.setItem(Key,json.stringfy(value))
    },[keey,value]))
    retuen [value , setVauel] as [typeof , typeof setvalude]
}