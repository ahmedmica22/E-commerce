import selectedProduct from "@/api/SelectedProduct";
import Details from "@/app/_components/Deatails/Details";
import SingleProduct from "@/app/_components/SingleProduct/SingleProduct";
import getRelatedProducts from "@/ProductCategoryActions/relatedProduct.action";
import { ProductType } from "@/Types/ProductType";
import React from "react";

export default async function productDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await selectedProduct(id);
  // console.log(data.category._id);
  if (!data) <h1> No Products here</h1>;
  const RelatedProducts = await getRelatedProducts(data.category._id);

  return (
    <>
      <Details data={data} />
      <div className="container w-[80%] mx-auto my-12">
        <h1 className="text-3xl font-bold my-4 p-4 text-center texts">
          Related products
        </h1>
        <div className="flex flex-wrap">
          {RelatedProducts.data.map((currentProduct: ProductType) => (
            <SingleProduct key={currentProduct.id} product={currentProduct} />
          ))}
        </div>
      </div>
    </>
  );
}
