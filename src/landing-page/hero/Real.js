
import React from "react";
import "./Real.css";

function Real() {
  return (
    <section className="real-section">

      <div className="container mt-5">

        <h1 className="section-title">
          Real Estate-Focused Digital Mastery
        </h1>

        <div className="row">

        
          <div className="col-md-6">
            <img
              src="/images/cuate.png"
              alt="Real Estate Marketing"
            />
          </div>
 
          <div className="col-md-6">

            <h3>
              Unlock the Potential of Digital Real<br/> Estate Excellence
            </h3>

            <p>
              At Osumare, we understand that the real estate landscape<br/>
               demands a digital presence that aligns with the intricacies of<br/>
                property marketing. Our range of specialized services is <br/>
                meticulously designed to catapult your brand's success in the<br/>
                 ever-evolving digital property market.
            </p>

            <button className="real-estate-btn">
              Get started
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Real;
