
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Landscape.css";

function Landscape() {
  return (
    <>
      <div className="container landscape-section">
        <div className="row mt-5">

          <h2 style={{ textAlign: 'center' }}>
            Navigating Real Estate's Digital Landscape
          </h2>

          <p style={{ textAlign: 'center' }}>
            Insights for Real Estate Marketing Advantage
          </p>

          <div className="col-md-6 mt-5 landscape-cards">

             <div className="landscape-card">
  <i className="bi bi-stars"></i>
  <div>
  <h3>Market Trends Analysis</h3>
  <p>Predictive insights to guide real estate strategies.</p>
</div>
</div>

<div className="landscape-card">
  <i className="bi bi-lightning-fill"></i>
  <div>
  <h3>Targeted Buyer Persona</h3>
  <p>Understand and connect with your ideal property buyers.</p>
   </div>
</div>

<div className="landscape-card">
  <i className="bi bi-shield-fill-check"></i>
  <div>
  <h3>Competitor Insights</h3>
  <p>Stand out in the property market with informed strategies.</p>
   </div>
</div>

<div className="landscape-card">
  <i className="bi bi-file-earmark-image"></i>
  <div>
  <h3>Visual Content Appeal</h3>
  <p>Captivate buyers with appealing visuals and immersive experiences.</p>
   </div>
</div>
          </div>

          <div className="col-md-6 mt-5 landscape-image">
            <img
              src="/images/frame.png"
              alt=""
              className="img-fluid"
              style={{ width: '80%', height: '80%' }}
            />
          </div>

        </div>
      </div>
    </>
  );
}

export default Landscape;
