import React, { useState } from "react";

export default function UrlOpener() {
  const [urls, setUrls] = useState("");
  const [invalidUrls, setInvalidUrls] = useState([]);

  const privacyFeatures = [
    "No tracking",
    "No cookies",
    "Frontend-only",
    "Safe & private"
  ];

  const handleCheckAndOpen = () => {
    setInvalidUrls([]);
    const list = urls
      .split("\n")
      .map((u) => u.trim())
      .filter((u) => u);

    const invalid = [];
    let delay = 0;

    list.forEach((url) => {
      let checkUrl = /^https?:\/\//i.test(url) ? url : "https://" + url;

      try {
        new URL(checkUrl);
        setTimeout(() => {
          window.open(checkUrl, "_blank", "noopener,noreferrer");
        }, delay);
        delay += 200;
      } catch {
        invalid.push(url);
      }
    });

    setInvalidUrls(invalid);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center px-4 py-12">
      
      {/* 🔹 Main Tool Card */}
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Bulk URL Opener
        </h1>

        {/* Textarea */}
        <textarea
          className="
            w-full h-44 resize-y rounded-xl border border-gray-300 p-5 text-sm
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            placeholder:text-gray-400
          "
          placeholder="Paste multiple URLs here (one per line)…"
          value={urls}
          onChange={(e) => setUrls(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleCheckAndOpen}
          className="
            mt-5 w-full py-3 rounded-xl bg-blue-600 text-white font-semibold
            hover:bg-blue-700 active:scale-[0.98] transition-all
          "
        >
          Open Valid URLs
        </button>

        {/* Invalid URLs */}
        {invalidUrls.length > 0 && (
          <div className="mt-6">
            <h2 className="text-red-600 font-semibold mb-3">
              Invalid URLs ({invalidUrls.length})
            </h2>
            <div className="space-y-2">
              {invalidUrls.map((url, i) => (
                <div
                  key={i}
                  className="bg-red-50 text-red-800 px-3 py-2 rounded-lg truncate text-sm"
                >
                  {url}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Privacy Section – Professional Website Feel */}
      <div className="w-full max-w-3xl mt-16 text-center text-gray-600">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Privacy & Data Safety
        </h2>
        <p className="mb-6">
          This tool works entirely in your browser. Your URLs are never sent anywhere.
        </p>

        {/* Cards for Privacy Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {privacyFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex items-center justify-center font-medium text-gray-700"
            >
              ✔ {feature}
            </div>
          ))}
        </div>

        <p className="text-xl text-gray-400 mt-6">
          Browsers may block multiple tabs for security reasons.
        </p>
      </div>
    </div>
  );
}
