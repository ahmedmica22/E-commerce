"use client";
import getLoggedUserCart from "@/CartActions/getUserCart.action";
import RemoveItemFromCart from "@/CartActions/removeCArtItem.action";
import updateCartQuantity from "@/CartActions/updateCartQuantity.action";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import clearCart from "@/CartActions/clearCartItem.action";
import { CartContext } from "@/context/cartContext";
import { CartProductType } from "@/Types/cart.type";
import Link from "next/link";
import Image from "next/image";
export default function Cart() {
  const [products, setproducts] = useState([]);
  const [isLoading, setisLoading] = useState(true);
  const [removeDisable, setremoveDisable] = useState(false);
  const [updateDisable, setupdateDisable] = useState(false);
  const [loadingUpdate, setloadingUpdate] = useState(false);
  const [currentId, setcurrentId] = useState("");
  const [total, settotal] = useState(0);
  const [cartId, setcartId] = useState("")
const context = useContext(CartContext);
if (!context) {
  throw new Error("Cart must be used within a CartContextProvider");
}
const { numberOfCartItem, setnumberOfCartItem } = context;

  async function deleteProduct(id: string) {
    setremoveDisable(true);
    setupdateDisable(true);
    const res = await RemoveItemFromCart(id);
    if (res.status === "success") {
      setproducts(res.data.products);
      toast.success("Product has been deleted ✅", {
        position: "top-center",
        duration: 3000,
      });
      let sum = 0;
      res.data.products.forEach((product: CartProductType) => {
        sum += product.count;
      });
      getuserCart();
      setnumberOfCartItem(sum);
      setremoveDisable(false);
      setupdateDisable(false);
    } else {
      toast.error("can't delete this product right now ! 🤷‍♂️", {
        position: "top-center",
        duration: 3000,
      });
      setremoveDisable(false);
      setupdateDisable(false);
    }
  }

  async function getuserCart() {
    try {
      const res = await getLoggedUserCart();
      if (res.status === "success") {
        settotal(res.data.totalCartPrice);
        // console.log(res.cartId);
        setcartId(res.cartId)

        setproducts(res.data.products);
        setisLoading(false);
      }
    } catch (err) {
      console.log(err);
      setisLoading(false);
    }
  }
  async function updateProduct(id: string, count: string, sign: string) {
    setcurrentId(id);
    setloadingUpdate(true);
    setupdateDisable(true);
    setremoveDisable(true);
    const res = await updateCartQuantity(id, count);
    console.log(res);
    if (res.status === "success") {
      setproducts(res.data.products);
      toast.success("Product quantity has been updated ✅", {
        position: "top-center",
        duration: 3000,
      });
      if (sign === "+") {
        setnumberOfCartItem(numberOfCartItem + 1);
      } else if (sign === "-") {
        setnumberOfCartItem(numberOfCartItem - 1);
      }
      getuserCart();
      setloadingUpdate(false);
      setremoveDisable(false);
      setupdateDisable(false);
    } else {
      toast.error("can't update this product right now ! 🤷‍♂️", {
        position: "top-center",
        duration: 3000,
      });
      setupdateDisable(false);
      setloadingUpdate(false);
      setremoveDisable(false);
    }
  }
  async function clear() {
    const res = await clearCart();
    if (res.message === "success") {
      setproducts([]);
      toast.success("cart cleared successfully ✅", {
        position: "top-center",
        duration: 3000,
      });
    }
  }

  useEffect(() => {
    getuserCart();
  }, []);

  if (isLoading) {
    return (
      <h1 className="text-center text-3xl font-bold text-slate-900 my-52 ">
        <div className="spinner">
          <div className="cube1"></div>
          <div className="cube2"></div>
        </div>
      </h1>
    );
  }

  return (
    <>
      {products?.length > 0 ? (
        <div className="w-2/3 mx-auto my-12 ">
          <div className="flex justify-end">
            <Button
              onClick={() => clear()}
              className="bg-red-500 hover:bg-red-700 cursor-pointer m-4 "
            >
              Clear cart item
            </Button>
          </div>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <h1 className="text-center text-emerald-600 text-3xl font-bold my-4">
              total cart price : {total}
            </h1>
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    IMAGE
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {products?.map((product: CartProductType) => (
                  <tr
                    key={product._id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="p-4">
                      <Image
                        src={product.product.imageCover}
                        className="w-16 md:w-32 max-w-full max-h-full"
                        alt="Apple Watch"
                        width={500}
                        height={500}
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <button
                          disabled={updateDisable}
                          onClick={() =>
                            updateProduct(
                              product.product.id,
                              `${product.count - 1}`,
                              "-"
                            )
                          }
                          className="disabled:bg-slate-300 disabled:text-white  inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                          type="button"
                        >
                          <span className="sr-only">Quantity button</span>
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 2"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M1 1h16"
                            />
                          </svg>
                        </button>
                        <div>
                          {product.product.id === currentId ? (
                            loadingUpdate ? (
                              <i className="fas fa-spinner fa-spin"></i>
                            ) : (
                              <span>{product.count}</span>
                            )
                          ) : (
                            <span>{product.count}</span>
                          )}
                        </div>
                        <button
                          disabled={updateDisable}
                          onClick={() =>
                            updateProduct(
                              product.product.id,
                              `${product.count + 1}`,
                              "+"
                            )
                          }
                          className="disabled:bg-slate-300 disabled:text-white inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                          type="button"
                        >
                          <span className="sr-only">Quantity button</span>
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 18 18"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 1v16M1 9h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {product.price * product.count} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button
                        disabled={removeDisable}
                        onClick={() => deleteProduct(product.product.id)}
                        className="text-red-600 disabled:bg-slate-800 disabled:p-2 disabled:rounded-2xl disabled:text-white   hover:underline cursor-pointer font-semibold"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={`/checkout/${cartId}`}><Button className="bg-blue-600 w-full cursor-pointer text-white my-4 p-6 hover:bg-blue-800">
            Checkot now
          </Button></Link>
        </div>
      ) : (
        <h1 className="text-center text-3xl font-bold text-red-700 my-12 ">
          no product added yet..!
        </h1>
      )}
    </>
  );
}
