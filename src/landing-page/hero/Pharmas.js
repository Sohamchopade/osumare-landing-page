
import React from "react";
import "./Pharmas.css";

function Pharmas() {
  return (
    <>
      <div className="pharma-background">
        <div className="container pharma-section">
          <div className="row mb-5">

            

            <div className="col-12 pharma-card mt-5">
              <img
                src="/images/card.png"
                alt=""
                className="img-fluid"
                style={{ width: '40%' }}
              />

              <div className="pharma-content">
                <h5>Tabish khan</h5>
                <p>
                  Osumare's expertise in pharma marketing is unparalleled.
                  Their strategies helped us navigate complex regulations
                  while driving remarkable growth.
                </p>
              </div>
            </div>
<br/>
<br/>
<br/>
            <div className="col-12 pharma-buttons" style={{marginTop:'30px'}}>
              <button>←</button>
              <button>→</button>
            </div>

          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">

          <h2 style={{ textAlign: "center", marginTop: '50px' }}>
            Frequently Asked Questions
          </h2>

          <p style={{ textAlign: "center", marginTop: '5px' }}>
            Pinpoint your audience with precision, ensuring your marketing efforts reach those
            <br />
            most likely to engage with your brand.
          </p>

          <div className="col-12 faq-box">

            <details>
              <summary>
                3. How does Osumare measure campaign success?
              </summary>
            </details>

            <details>
              <summary>
                3. How does Osumare measure campaign success?
              </summary>
            </details>

            <details open>
              <summary>
                3. How does Osumare measure campaign success?
              </summary>
              <p>
                We believe in measurable results. Our data-driven approach
                means that every campaign's performance is tracked, analyzed,
                and refined for optimal outcomes. We provide regular reports
                that detail key metrics, giving you clear insights into how
                our strategies are driving growth for your brand.
              </p>
            </details>

          </div>

        </div>
      </div>
    </>
  );
}

export default Pharmas;
