import React from "react";
import Slider from "../pages/home/Slider";
import WhyChooseUs from "../pages/home/WhyChooseUs";
import FeaturedWorkshops from "../pages/home/SaleProducts";
import NewProducts from "../pages/home/NewProducts";
import Testimonial from "../pages/home/Testimonial";
import Newsletter from "../pages/home/Blog";

export default function Home() {
  return (
    <>
      <Slider />
      <FeaturedWorkshops />
      <WhyChooseUs />
      <NewProducts />
      <Testimonial />
      <Newsletter />
    </>
  );
}
