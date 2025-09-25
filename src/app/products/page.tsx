import React from "react";

import getProducts from "@/api/product.api";
import SingleProduct from "../_components/SingleProduct/SingleProduct";
import { ProductType } from "@/Types/ProductType";

export default async function Products() {

const data = await getProducts()


  return (
    <>
      <div className="container w-[80%] mx-auto my-12">
        <div className="flex flex-wrap">
          {data.map((currentProduct : ProductType) => (
            <SingleProduct  key={currentProduct.id}  product={currentProduct} />
            
          ))}
        </div>
      </div>
    </>
  );
}
