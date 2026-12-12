
import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Services.css";

function Services() {
  return (
    <section className="services-section">

      <h2>Our Service Offerings</h2>

      <p className="subtitle">
        Strategies that Drive Property Market Excellence
      </p>

      <div className="services-container">

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-graph-up-arrow"></i>
          </div>
          <h3>Automotive SEO</h3>
          <p>
            Drive Your Success with Automotive SEO:
            Ignite Online Visibility and Outrace the Competition.
            Accelerate Your Business Growth Today.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-cursor"></i>
          </div>
          <h3>PPC Precision</h3>
          <p>
            Maximize visibility and drive quality traffic
            with meticulously targeted Pay-Per-Click campaigns.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-share"></i>
          </div>
          <h3>Social Acceleration</h3>
          <p>
            Engage and influence your audience across social
            media platforms, amplifying your brand's presence.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-file-earmark-text"></i>
          </div>
          <h3>Content Excellence</h3>
          <p>
            Craft compelling, automotive-specific content
            that resonates with enthusiasts and drives engagement.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-window"></i>
          </div>
          <h3>Web Design</h3>
          <p>
            Transform visitors into customers with
            high-performance websites designed for better experiences.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-bar-chart-line"></i>
          </div>
          <h3>Data-Driven Insights</h3>
          <p>
            Leverage data to refine your strategies,
            making informed decisions that drive revenue growth.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-lightbulb"></i>
          </div>
          <h3>End-to-End Solutions</h3>
          <p>
            From initial awareness to post-purchase loyalty,
            we offer solutions for every step of the journey.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">
            <i className="bi bi-camera-video"></i>
          </div>
          <h3>Video Marketing</h3>
          <p>
            Unleash the Power of Video Marketing:
            Captivate, Engage, and Elevate Your Brand.
          </p>
        </div>

      </div>

      <button className="services-btn">Get started</button>

    </section>
  );
}

export default Services;
