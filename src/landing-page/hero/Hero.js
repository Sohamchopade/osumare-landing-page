
import React from "react";
import "./Hero.css";

function Hero() {
  return (
   <section
  className="hero"
  style={{
    backgroundImage: 'url("/images/back.png")'
  }}
>
      <div className="container">
        <div className="hero-content">

          <h1>
            Elevate <span>Real Estate Success</span> with
            <br />
            Osumare's Digital Expertise
          </h1>

          <p>
            Tailored Solutions for Thriving in the Digital Real Estate Landscape
          </p>

          <button className="hero-btn mb-5">
            Get started
          </button>

          <div className="hero-image mt-5"style={{marginTop:'900px',width:'70%'}}> 
            <img
              src="/images/hero.png"
              alt="Real estate marketing illustration"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
