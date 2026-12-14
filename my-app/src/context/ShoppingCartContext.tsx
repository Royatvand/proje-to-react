import { createContext, useState, type ReactNode } from "react";
import type { IProduct } from "../types/servers";

interface ShoppingCartContextType {
    cartitems: IProduct[];
}

interface ShoppingCartProviderProps {
    children: ReactNode;
}

export const ShoppingCartContext = createContext<ShoppingCartContextType>({
    cartitems: []
});

export function ShoppingCartProvider({ children }: ShoppingCartProviderProps) {
    const [cartitems] = useState<IProduct[]>([]);

    return (
        <ShoppingCartContext.Provider value={{ cartitems }}>
            {children}
        </ShoppingCartContext.Provider>
    );
}
