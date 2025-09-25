"use client";
import getLoggedUserCart from "@/CartActions/getUserCart.action";
import {
  createContext,
  useEffect,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

type CartContextType = {
  numberOfCartItem: number;
  setnumberOfCartItem: Dispatch<SetStateAction<number>>;
};

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export default function CartContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  
  const [numberOfCartItem, setnumberOfCartItem] = useState(0);

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        setnumberOfCartItem(sum);
      }
    } catch (error) {
      console.log("not login");
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}
