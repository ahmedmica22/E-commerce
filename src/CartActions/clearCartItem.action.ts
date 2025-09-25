"use server";

import { getMyToken } from "@/utilities/getMyToken";

export default async function clearCart() {
  const token = await getMyToken();
  if (!token) throw new Error("please login to be able to clear cart item ");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    method: "DELETE",
    headers: {
      token,
    },
  });
  const payload =  res.json();
  return payload;
}
