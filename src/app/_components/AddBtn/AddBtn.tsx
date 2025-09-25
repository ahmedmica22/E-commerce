"use client";

import AddToCart from "@/CartActions/addToCart.action";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/cartContext";
import React, { useContext } from "react";
import { toast } from "sonner";

export default function AddBtn({ id }: { id: string }) {
  const context = useContext(CartContext);
  if (!context) throw new Error("CartContext is undefined");
  const {numberOfCartItem ,setnumberOfCartItem} = context
  async function checkAddProduct(id: string) {
    const res = await AddToCart(id);

    if (res.status === "success") {
      toast.success("product added to cart successfuly ❤️", {
        position: "top-center",
        duration: 3000,
      });
      setnumberOfCartItem(numberOfCartItem + 1)
    } else {
      toast.error(res.message, {
        position: "top-center",
        duration: 3000,
      });
    }
  }

  return (
    <>
      <Button
        onClick={() => checkAddProduct(id)}
        className="cursor-pointer w-full"
      >
        Add To Cart
      </Button>
    </>
  );
}
