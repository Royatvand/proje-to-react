import { createContext, useContext, useState, type ReactNode } from "react";
import type { IProduct } from "../types/servers";
interface ShoppingCartProvider {
    children: ReactNode;
}

interface CartItem{
    id:number,
    qty:number 
}

interface ShoppingCartContext {
    cartitems: CartItem[];
}



export const ShoppingCartContext = createContext({}as ShoppingCartContext);

//کاستوم  هوک
export const useShoppingCartContext =()=>{
    return useContext(ShoppingCartContext)
}

export function ShoppingCartProvider({ children }: ShoppingCartProvider) {
    const [cartitems,setCartItems] = useState<CartItem[]>([]);

    return (
        <ShoppingCartContext.Provider value={{ cartitems }}>
            {children}
        </ShoppingCartContext.Provider>
    );
}
