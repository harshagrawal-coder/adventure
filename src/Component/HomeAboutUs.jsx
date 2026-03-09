import React from "react";

const HomeAboutUs = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      {/* Heading */}
      <h2 className="text-3xl font-primary font-bold text-center mb-8">
        About Prime Holiday
      </h2>

      {/* Short About Content */}
      <p className="text-gray-700 font-secondary max-w-3xl mx-auto text-center mb-12 leading-relaxed">
        Prime Holiday is your trusted India-based travel partner dedicated to
        creating comfortable, affordable, and memorable travel experiences.  
        From hill stations to beaches, spiritual spots to adventure trips, we
        craft holidays that feel truly personal and stress-free.
      </p>

      {/* Why Choose Us (Short Version) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">

        <div className="p-6 bg-gray-50 shadow-sm text-center">
          <h3 className="font-primary font-semibold text-lg mb-2">
            Expert Planning
          </h3>
          <p className="text-gray-600 text-sm font-secondary">
            Tailored itineraries crafted by travel experts.
          </p>
        </div>

        <div className="p-6 bg-gray-50 shadow-sm text-center">
          <h3 className="font-primary font-semibold text-lg mb-2">
            Best Price Deals
          </h3>
          <p className="text-gray-600 text-sm font-secondary">
            Affordable packages with transparent pricing.
          </p>
        </div>

        <div className="p-6 bg-gray-50 shadow-sm text-center">
          <h3 className="font-primary font-semibold text-lg mb-2">
            Trusted Service
          </h3>
          <p className="text-gray-600 text-sm font-secondary">
            Safe, comfortable and reliable travel experiences.
          </p>
        </div>

        <div className="p-6 bg-gray-50 shadow-sm text-center">
          <h3 className="font-primary font-semibold text-lg mb-2">
            24×7 Support
          </h3>
          <p className="text-gray-600 text-sm font-secondary">
            Assistance before and during your entire trip.
          </p>
        </div>

      </div>
    </section>
  );
};

export default HomeAboutUs;
