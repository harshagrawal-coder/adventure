import React from "react";

const blogs = [
  {
    title: "Best Time to Visit Kashmir – Complete Guide",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=600",
    desc: "Kashmir offers different experiences every season. Find out the perfect month for your trip.",
  },
  {
    title: "Top 5 Hill Stations in India You Must Visit",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600",
    desc: "Discover the most popular and peaceful hill stations across India.",
  },
  {
    title: "Goa Beyond Beaches – Hidden Places You Shouldn’t Miss",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600",
    desc: "Explore the hidden beauty of Goa including forts, waterfalls, and spice gardens.",
  },
  {
    title: "Kerala Backwaters Travel Guide",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600",
    desc: "Experience a peaceful journey through Kerala's world-famous backwaters.",
  },
  {
    title: "Top Adventure Destinations in India",
    image: "https://imgs.search.brave.com/LxQ1PscQqegTnBY9bgni9lJChoQ6j-lpctq5A6y5fmE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dHJhdmVsdG9pbmRp/YS5vcmcvYmxvZy93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMi8w/Mi8xNTg5MzM2MTk1/X2FsbGVwcGV5LWth/eWFraW5nLTEuanBn/LTg0MHg2MDAuanBn",
    desc: "From treks to water sports—explore the thrill side of India.",
  },
  {
    title: "North-East India: Paradise You Must Explore",
    image: "https://imgs.search.brave.com/I9HeBbhEqwePHsmRc-YJA4KBAVysGB4sG1sKermPhoQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5lYXNlbXl0cmlw/LmNvbS9tZWRpYS9C/bG9nL0luZGlhLzYz/Nzc2MzA1NTgyNDY4/Njk4My82Mzc3NjMw/NTU4MjQ2ODY5ODNZ/WjNDVDguanBn",
    desc: "Waterfalls, caves, mountains, culture—discover the beauty of the North-East.",
  },
];

const HomeBlog = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-primary font-bold mb-8 ">
        Latest Travel Blogs
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="bg-white shadow hover:shadow-lg transition cursor-pointer"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-5">
              <h3 className="font-primary text-lg font-semibold mb-2">
                {blog.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {blog.desc}
              </p>

              <button className="mt-4 text-blue-600 font-semibold text-sm">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeBlog;
