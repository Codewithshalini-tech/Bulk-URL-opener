import React from "react";
import Hero from "./components/Hero";
import UrlOpener from "./components/UrlOpener";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans">
      <Hero />
      <UrlOpener />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
}
