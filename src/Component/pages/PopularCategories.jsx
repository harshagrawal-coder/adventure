import React from "react";

const categories = [
  {
    title: "Hill Stations",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200",
  },
  {
    title: "Beaches",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
  },
  {
    title: "Spiritual Destinations",
    image: "https://images.jansatta.com/2020/07/ujjain-mahakal.jpg?w=440",
  },
  {
    title: "Heritage Sites",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200",
  },
  {
    title: "Adventure Treks",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSQMaK1ELvF95_mP-1oPoo1In6a6Ky_g4Osw&s",
  },
];

const PopularCategories = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="font-primary text-3xl font-black text-gray-800 tracking-wide">
        Popular Categories
      </h2>
      <p className="text-gray-800  font-secondary mt-4 mb-10 text-[20px]">
        Find trips based on your mood
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((item, i) => (
          <div
            key={i}
            className="group relative rounded-2xl overflow-hidden shadow-md cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
            <h3 className="absolute bottom-4 left-4 text-white text-lg font-primary font-semibold tracking-wider">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularCategories;
