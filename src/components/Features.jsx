import React from "react";

export default function Features() {
  const features = [
    "Open multiple URLs in one click",
    "Automatic validation of invalid links",
    "100% frontend-only, no data sent anywhere",
    "Safe, private, and fast"
  ];

  return (
    <section className="w-full py-16 bg-gray-100 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10 mt-[-80px] text-gray-900">
          Why You'll Love This Tool?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex items-start gap-4"
            >
              {/* Optional icon */}
              <div className="text-blue-500 text-2xl mt-1">✔️</div>
              <p className="text-gray-700 font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
