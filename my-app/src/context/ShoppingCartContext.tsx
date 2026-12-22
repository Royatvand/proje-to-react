import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Navigate, useNavigate } from 'react-router-dom';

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
  isLogin: boolean;
  handelLogin : ()=>;
  handelLogout  : ()=> void;
}

export const ShoppingCartContext = createContext({} as ShoppingCartContext);

// کاستوم هوک
export const useShoppingCartContext = () => {
  return useContext(ShoppingCartContext);
};

export function ShoppingCartProvider({ children }: ShoppingCartProvider) {
  const [cartitems, setCartItems] = useLocalStorage<CartItem[]>("cartitems", []);

  const handleIncreaseProductQty = (id: number) => {
    setCartItems((currentItems) => {
      const selectedItem = currentItems.find((item) => item.id === id);

      if (selectedItem == null) {
        return [...currentItems, { id, qty: 1 }];
      }

      return currentItems.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      );
    });
  };

  const handleDecreaseProductQty = (id: number) => {
    setCartItems((currentItems) => {
      const selectedItem = currentItems.find((item) => item.id === id);

      if (selectedItem == null) {
        return currentItems;
      }

      if (selectedItem.qty === 1) {
        return currentItems.filter((item) => item.id !== id);
      }

      return currentItems.map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      );
    });
  };

  const getProductQty = (id: number) => {
    setCartItems((currentItems) =>
    return cartitems.find((item) => item.id === id)?.qty || 0;
  };

  const handelRemoveProduct = (id: number) => {
      currentItems.filter((item) => item.id !== id)
    );
  };

  const cartQty = cartitems.reduce(
  );
    (totalQty, item) => totalQty + item.qty,
    0

  const [isLogin, setIsLogin] = useState(false)

  const handelLogin = (username, password :string)>{
    login(username , passworf).finaly((dsata)=>{
      setIsLogin(true);
      let token  = "gklm;rkog[weraop]g"
      localStorage.setItem("token" token)
    })
    setIsLogin(true)
    Navigate  ("/")
  }

    const handelLogout = ()>{
    setIsLogin(false)
    NAVIGATE("/login")
    localStorage.rempveitem("token")
  }


  const Navigate = useNavigate()

  useEffect(() => {
   let  token = localStorage.getItem("token")
      if(token){
        setIsLogin(true)

    };
  }, [])

  return (
    <ShoppingCartContext.Provider
      value={{
        cartitems,
        handleIncreaseProductQty,
        handleDecreaseProductQty,
        getProductQty,
        handelRemoveProduct,
        handelLogout,
        cartQty,
        isLogin,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}
