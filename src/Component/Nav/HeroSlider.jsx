import React, { useState, useEffect } from "react";
import jodhpur from "../../assets/jodhpur.jpg";
import rann from "../../assets/Rann.jpg";
import beach from "../../assets/beach.avif";
import mountain from "../../assets/mountain.avif";

const images = [jodhpur, rann, beach, mountain];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full h-[500px] relative overflow-hidden">
      {images.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ${
            index === i ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            height: "500px",
            overflow: "hidden",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-black/30"></div>
    </section>
  );
};

export default HeroSlider;
