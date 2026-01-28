const testimonials = [
  {
    name: "Jane Doe",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    comment: "This tool saved me hours! So easy and fast. Highly recommended."
  },
  {
    name: "John Smith",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    comment: "I love how it checks invalid URLs automatically. Super handy!"
  },
  {
    name: "Emily Johnson",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    comment: "Safe, private, and works directly in the browser. Exactly what I needed."
  }
];

export default function Testimonials() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-15 px-4 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-10">What Our Users Say</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="bg-white p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center"
          >
            <p className="text-gray-700 mb-4 text-center">{t.comment}</p>
            <div className="flex items-center gap-3 mt-auto">
              <img
                src={t.photo}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="font-medium text-gray-800">{t.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
