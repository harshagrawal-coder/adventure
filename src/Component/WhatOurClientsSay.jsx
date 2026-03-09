import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Karan Malhotra",
    text: "Very comfortable and clean place. Staff was friendly.",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
  },
  {
    name: "Shridhar Verma",
    text: "Excellent stay. Would definitely come again.",
    image: "https://i.pravatar.cc/150?img=33",
    rating: 4,
  },
  {
    name: "Anjali Kapoor",
    text: "Loved the ambience and service. Totally worth it.",
    image: "https://i.pravatar.cc/150?img=47",
    rating: 5,
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col items-center py-10">
      <h2 className="text-3xl font-bold mb-8">What Our Customers Say</h2>

      <div className="w-full max-w-xl overflow-hidden relative">
        <div
          className="flex transition-transform duration-700"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((item, i) => (
            <div key={i} className="w-full flex-shrink-0 px-4">
              
             
              <div className="bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] p-6">
                
                <div className="flex gap-4 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-yellow-500 text-sm">
                      {"★".repeat(item.rating)}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INDICATORS */}
      <div className="flex mt-5 gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${
              index === i ? "bg-blue-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
