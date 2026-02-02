import React from "react";
import Hero from "../../component/Hero.jsx";
import Testimonial from "../../component/Testimonial.jsx";
import Projects from "../../component/Projects.jsx";
import Contact from "../../component/Contact.jsx";
import Blog from "../../component/Blog.jsx";

function Home() {
  return (
    <div>
      <Hero />
      <Projects />
      <Blog />
      <Testimonial />
      <Contact />
      
    </div>
  );
}

export default Home;
