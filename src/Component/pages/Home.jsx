import React from "react";
import Nav from "../Nav/Nav";
import HeroSlider from "../Nav/HeroSlider";
import FeaturedPlaces from "./FeaturedPlace";
import PopularCategories from "./PopularCategories";
import HomeGallery from "../HomeGallery";
import HomeBlog from "../HomeBlog";
import HomeAboutUs from "../HomeAboutUs";
import WhatOurClientsSay from "../WhatOurClientsSay";
import Footer from "../Footer/Footer";

const Home = () => {
  return (
    <>
      <Nav />
      <HeroSlider />
      <PopularCategories />
      <FeaturedPlaces />
      <HomeGallery />
      <HomeBlog />
      <HomeAboutUs />
<WhatOurClientsSay />
<Footer/>
    
    </>
  );
};

export default Home;
