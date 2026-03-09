import React, { useState } from "react";

const places = [
  {
    id: 1,
    name: "Kashmir",
    location: "Jammu & Kashmir",
    days: "5N / 6D",
    price: "₹18,999",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=900",
  },
  {
    id: 2,
    name: "Manali",
    location: "Himachal Pradesh",
    days: "3N / 4D",
    price: "₹9,999",
    rating: 4.5,
    image:
      "https://imgs.search.brave.com/tk-iXlUedXrPh74Mfprad4EnbNxGdrU6SZb7cTh90Ik/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTUy/ODIyNTM5My9waG90/by9tYW5hbGktaGlt/YWNoYWwtcHJhZGVz/aC1pbmRpYS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9Z0tK/S2N5OEdVSlNWc3JG/WlNyTFRTTEpYSExh/TDJocVpZQ3AwQnRG/SHZWcz0  ",
  },
  {
    id: 3,
    name: "Goa",
    location: "Goa",
    days: "3N / 4D",
    price: "₹10,999",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=900",
  },
  {
    id: 4,
    name: "Kerala",
    location: "Kerala",
    days: "4N / 5D",
    price: "₹14,999",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=900",
  },
  {
    id: 5,
    name: "Rajasthan",
    location: "Rajasthan",
    days: "5N / 6D",
    price: "₹16,999",
    rating: 4.5,
    image:
      "https://imgs.search.brave.com/1Z7-MpmzAtRgdbNmmbysSCcwtKOobo6gejCFoD3YSc8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1w/aG90by92aWV3LWhh/d2FtYWhhbC1qYWlw/dXItaW5kaWEtMjYw/bnctNDg5MTMwOTk5/LmpwZw",
  },
  {
    id: 6,
    name: "Sikkim",
    location: "Sikkim",
    days: "4N / 5D",
    price: "₹17,999",
    rating: 4.7,
    image:
      "https://imgs.search.brave.com/yKuXipx1wNjHeBpg2WJx-y-hhYq3AEFJwNSivhFfjb8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kZWlo/NDN5bTUzd2lmLmNs/b3VkZnJvbnQubmV0/L3J1bXRlay1tb25h/c3Rlcnktc2lra2lt/LWluZGlhLXNodXR0/ZXJzdG9ja182NzYx/NzM1NjguanBnX2Ni/OTY2MTg2MDcuanBn",
  },
  {
    id: 7,
    name: "Varanasi",
    location: "Uttar Pradesh",
    days: "2N / 3D",
    price: "₹7,499",
    rating: 4.6,
    image:
      "https://imgs.search.brave.com/gDQVbgciwegQiSMUOY_i437Q8uM6Hj6lSdfVkJvd3d8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvODcz/Nzk2MDAvcGhvdG8v/dmFyYW5hc2ktbW9y/bmluZy5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9ODNFbkxV/Qmt2ZWdadjdfMXN3/QzRxWnRDZzJUdE9G/QzNBUHBoNEIzNEdp/MD0",
  },
  {
    id: 8,
    name: "Darjeeling",
    location: "West Bengal",
    days: "3N / 4D",
    price: "₹12,999",
    rating: 4.6,
    image:
      "https://travelnews2014.wordpress.com/wp-content/uploads/2014/05/darjeeling-tourism.jpg",
  },
  {
    id: 9,
    name: "Meghalaya",
    location: "Shillong",
    days: "3N / 4D",
    price: "₹13,999",
    rating: 4.7,
    image:
      "https://www.borderlens.com/wp-content/uploads/2024/09/Seven-Sisters-Falls-1024x636.jpg",
  },
  {
    id: 10,
    name: "Andaman",
    location: "Port Blair",
    days: "5N / 6D",
    price: "₹22,999",
    rating: 4.8,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM34PAYjxV_dM2l5m7j6NL6o8kwOJmtHVM0w&s",
  },
];

const FeaturedTenPlacesSlider = () => {
  const [index, setIndex] = useState(0);

  const cardWidth = 220;
  const visibleCards = 3;
  const maxIndex = places.length - visibleCards;

  const nextSlide = () => {
    if (index < maxIndex) setIndex(index + 1);
  };

  const prevSlide = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 relative">
      <h2 className="text-3xl font-primary font-bold mb-6">
        Top Indian Destinations
      </h2>

      <button
        onClick={prevSlide}
        disabled={index === 0}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow px-3 py-2 rounded-full z-10 disabled:opacity-40"
      >
        ◀
      </button>

      <button
        onClick={nextSlide}
        disabled={index === maxIndex}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow px-3 py-2 rounded-full z-10 disabled:opacity-40"
      >
        ▶
      </button>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700"
          style={{ transform: `translateX(-${index * cardWidth}px)` }}
        >
          {places.map((place) => (
            <div
              key={place.id}
              className="min-w-[260px] mx-2 bg-white rounded-xl shadow"
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-40 w-full object-cover rounded-t-xl"
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold">{place.name}</h3>
                <p className="text-sm text-gray-600">{place.location}</p>

                <div className="flex justify-between mt-2 text-sm">
                  <span>🕒 {place.days}</span>
                  <span className="font-bold">{place.price}</span>
                </div>

                <p className="mt-1 text-yellow-500 font-semibold">
                  ⭐ {place.rating}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTenPlacesSlider;
