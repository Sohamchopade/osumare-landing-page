
import React from "react";
import "./Experts.css";

function Experts() {
  return (
    <>
      <div style={{ width: "100%" }}>
        <div className="container-fluid experts-section">
          <div className="row mt-5">

            <div className="col-12">
              <h2 style={{ textAlign: 'center' }}>Our Expertise in Action</h2>
            </div>

            <div className="col-12 col-md-6 mt-5 expert-card">
              <img src="/images/cta-expert.png" alt="" />
              <h4>Effective CTAs</h4>
              <p>
                See how our strategic CTAs drove a significant increase<br/>
                in property inquiries and accelerated sales for a real<br/>
                estate agency.
              </p>
            </div>

            <div className="col-12 col-md-6 mt-5 expert-card">
              <img src="/images/landing-expert.png" alt="" />
              <h4>Conversion-Optimized Landing Pages</h4>
              <p>
                Explore a case study where our landing page<br/>
                optimization increased property lead conversion rates<br/>
                by 30%.
              </p>
            </div>

            <div className="col-12 col-md-6 mt-5 expert-card">
              <img src="/images/social-expert.png" alt="" />
              <h4>Trust Building with Social Proof</h4>
              <p>
                Discover how leveraging client testimonials boosted<br/>
                buyer confidence, leading to higher conversion rates<br/>
                for a property development project.
              </p>
            </div>

            <div className="col-12 col-md-6 mt-5 expert-card">
              <img src="/images/mobile-expert.png" alt="" />
              <h4>Mobile-First Success</h4>
              <p>
                Learn how our mobile-responsive design approach<br/>
                resulted in a 25% increase in inquiries from mobile<br/>
                users for a real estate agency.
              </p>
            </div>

            <div className="col-12 peace-pharma-section">
              <div className="peace-section">
                <h2>Your Peace of Mind</h2>
                <p>
                  Through our conversion-focused strategies, we ensure that property<br/>
                  seekers are not just visitors, but engaged prospects ready to make<br/>
                  their next move in the real estate market.
                </p>
                <button>Get started</button>
              </div>

              <div className="pharma-heading">
                <h2>What Our Pharma Partners Say</h2>
                <p>Driving Transformations, One Brand at a Time</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Experts;
