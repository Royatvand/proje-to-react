import { createContext, useContext, useState, type ReactNode } from "react";
import { useLocalSrorage } from "../hooks/useLocalStorage";

interface ShoppingCartProvider {
  children: ReactNode;
}

interface CartItem {
  id: number;
  qty: number;
}

// qty میشه تعداد محصولی که ما توی سبد خرید داریم
// زمانی که بخوایم از یه فانکشن چند جا استفاده کنیم از useContext استفاده می‌کنیم

interface ShoppingCartContext {
  cartitems: CartItem[];
  handleIncreaseProductQty: (id: number) => void;
  handleDecreaseProductQty: (id: number) => void;
  getProductQty: (id: number) => number;
  handelRemoveProduct: (id: number) => void;
  cartQty: number;
}

export const ShoppingCartContext = createContext({} as ShoppingCartContext);

const [cartItems , setCartItems] = useLocalSrorage<CartItem[]>("cartitems",[])
// کاستوم هوک
export const useShoppingCartContext = () => {
  return useContext(ShoppingCartContext);
};

export function ShoppingCartProvider({ children }: ShoppingCartProvider) {
  const [cartitems, setCartItems] = useState<CartItem[]>([]);

  const handleIncreaseProductQty = (id: number) => {
    setCartItems((currentItems) => {
      const selectedItem = currentItems.find((item) => item.id === id);

      if (selectedItem == null) {
        return [...currentItems, { id: id, qty: 1 }];
      } else {
        return currentItems.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              qty: item.qty + 1,
            };
          } else {
            return item;
          }
        });
      }
    });
  };

  const handleDecreaseProductQty = (id: number) => {
    setCartItems((currentItems) => {
      const selectedItem = currentItems.find((item) => item.id === id);

      if (selectedItem?.qty === 1) {
        return currentItems.filter((item) => item.id !== id);
      } else {
        return currentItems.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              qty: item.qty - 1,
            };
          } else {
            return item;
          }
        });
      }
    });
  };

  const getProductQty = (id: number) => {
    return cartitems.find((item) => item.id === id)?.qty || 0;
  };

  const handelRemoveProduct = (id: number) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  };

  const cartQty = cartitems.reduce(
    (totalQty, item) => totalQty + item.qty,
    0
  );

  return (
    <ShoppingCartContext.Provider
      value={{
        cartitems,
        handleIncreaseProductQty,
        handleDecreaseProductQty,
        getProductQty,
        handelRemoveProduct,
        cartQty,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}
