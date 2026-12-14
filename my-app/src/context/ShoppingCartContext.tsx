
import { createContext, useState, type ReactNode } from "react";
import type { IProductRating } from "../types/servers";

interface ShoppingCartContextType {
    cartitems: IProductRating[];
}

interface ShoppingCartProviderProps {
    children: ReactNode;
}

export const ShoppingCartContext = createContext<ShoppingCartContextType>({
    cartitems: []
});

export function ShoppingCartProvider({ children }: ShoppingCartProviderProps) {
    const [cartitems, SetCartitems] = useState<IProductRating[]>([]);

    return (
        <ShoppingCartContext.Provider value={{ cartitems }}>
            {children}
        </ShoppingCartContext.Provider>
    );
}
