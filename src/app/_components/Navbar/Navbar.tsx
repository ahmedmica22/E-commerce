"use client";
import Link from "next/link";
import React, { useContext } from "react";
import { signOut, useSession } from "next-auth/react";
import { CartContext } from "@/context/cartContext";

export default function Navbar() {
  const context = useContext(CartContext);
  if (!context) throw new Error("CartContext is undefined");

  const { numberOfCartItem } = context;
  const { data: session } = useSession();

  function logout() {
    signOut({ callbackUrl: "/login" });
  }

  return (
    <>
      <nav className="bg-red-500 text-white ">
        <div className="container w-full lg:w-[90%] mx-auto p-4 justify-between items-center flex flex-col gap-4 lg:flex-row">
          <div className="left">
            <ul className="flex gap-2 lg:gap-6 items-center">
              <li className="text-2xl flex ">
                <Link href="/">
                  <i className=" fa-solid fa-cart-shopping"></i>Freshcart
                </Link>
              </li>
              <li>
                <Link href="/">Home</Link>
              </li>
              {session && (
                <li>
                  <Link className="relative" href="/cart">
                    Cart
                    {numberOfCartItem > 0 && (
                      <span className="absolute top-[-12px] end-[-12px] flex size-5 rounded-full bg-slate-700 text-white justify-center items-center">
                        {numberOfCartItem}
                      </span>
                    )}
                  </Link>
                </li>
              )}

              <li>
                <Link href="/products">Products</Link>
              </li>
              <li>
                <Link href="/categories">Categories</Link>
              </li>
              <li>
                <Link href="brands">Brands</Link>
              </li>
            </ul>
          </div>
          <div className="right">
            <ul className="flex gap-4">
              {!session ? (
                <>
                  <li>
                    <i className="fab fa-facebook"></i>
                  </li>
                  <li>
                    <i className="fab fa-instagram"></i>
                  </li>
                  <li>
                    <i className="fab fa-twitter"></i>
                  </li>
                  <li>
                    <i className="fab fa-tiktok"></i>
                  </li>
                  <li>
                    <i className="fab fa-linkdin"></i>
                  </li>
                  <li>
                    <Link href="/register">Register</Link>
                  </li>
                  <li>
                    <Link href="/login">Login</Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <span className="cursor-pointer" onClick={logout}>
                      Signout
                    </span>
                  </li>

                  {session && <li> Hi {session?.user?.name}</li>}
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
