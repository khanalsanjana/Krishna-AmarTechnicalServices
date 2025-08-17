import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL + '/hero.jpg'})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="overlay"></div>
      <div className="hero-content">
        <h1>Krishna & Amar Technical Services L.L.C</h1>
        <p>Trusted Technical Partner in Dubai </p>
        <a href="#about" className="hero-btn">Learn More</a>
      </div>
    </section>
  );
}

export default Hero;
