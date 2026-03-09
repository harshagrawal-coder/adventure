import React from "react";
import Nav from "./Component/Nav/Nav";
import { Route, Routes } from "react-router-dom";
import Home from "./Component/pages/Home";
import About from "./Component/pages/About";
import Blog from "./Component/pages/Blog";
import Contact from "./Component/pages/Contact";
import Tour from "./Component/pages/Tour";
import Gallery from "./Component/pages/Gallery";

const App = () => {
  return (
    <>
   

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tour" element={<Tour/>} />
        <Route path="/gallery" element={<Gallery/>} />
      </Routes>
    </>
  );
};

export default App;
