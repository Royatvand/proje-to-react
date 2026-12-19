import { createContext, useContext, useState, type ReactNode } from "react";
interface ShoppingCartProvider {
    children: ReactNode;
}

interface CartItem {
    id: number,
    qty: number
}
//qty میشه تعداد محصول که ما توی سبد خرید داریم 
//زمانی که بخایم از یه  فانکشن چند تا جا  استفاده کنیم از  یوز  کانتکس استفاده  میکنیم  
interface ShoppingCartContext {
    cartitems: CartItem[];
    handelIncreaseProductQty: (id: number) => void
    handelDecraseProductQty: (id: number) => void
}

export const ShoppingCartContext = createContext({} as ShoppingCartContext);

//کاستوم  هوک
export const useShoppingCartContext = () => {
    return useContext(ShoppingCartContext)
}

export function ShoppingCartProvider({ children }: ShoppingCartProvider) {
    const [cartitems, setCartItems] = useState<CartItem[]>([]);

    const handelIncreaseProductQty = (id: number) => {
        setCartItems(currentItems => {
            const selectedItem = currentItems.find(item => item.id === id);

            if (selectedItem == null) {
                return [...currentItems, { id: id, qty: 1 }];
            } else {
                return currentItems.map(item => {
                    if (item.id === id) {
                        return {
                            ...item,
                            qty: item.qty + 1
                        };
                    } else {
                        return item;
                    }
                });
            }
        });
    };


    const handelDecraseProductQty = (id: number) => {
        setCartItems(currentItems => {
            const selectedItem = currentItems.find(item => item.id === id);
            if (selectedItem?.qty === 1) {
                return currentItems.filter(item => item.id !== id);
            }
            else {
                return currentItems.map(item => {
                    if (item.id === id) {
                        return {
                            ...item,
                            qty: item.qty - 1
                        };
                    } else {
                        return item;
                    }
                });
            }
        });
    };

    return (
        <ShoppingCartContext.Provider value={{ cartitems, handelIncreaseProductQty, handelDecraseProductQty }}>
            {children}
        </ShoppingCartContext.Provider>
    );
}
