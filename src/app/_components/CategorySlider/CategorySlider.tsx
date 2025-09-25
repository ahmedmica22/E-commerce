
import getAllcategories from "@/api/AllCategories";
import React from "react";
import CategorySwiper from "../Categoryswiper/CategorySwiper";



export default async function CategorySlider() {
const data = await getAllcategories();

  return (
    <>
   <CategorySwiper data ={data} />
    </>
  );
}
