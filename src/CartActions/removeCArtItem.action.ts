"use server";
import { getMyToken } from "@/utilities/getMyToken";

export default async function RemoveItemFromCart(id: string) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("not authorized to remove this product from cart");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "DELETE",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });
  const payload = await res.json();
  return payload;
}
