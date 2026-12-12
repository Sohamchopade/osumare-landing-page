
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-section"style={{marginTop:'100px'}}>
      <div className="contact-heading mt-5">
        <h2>Connect with Our Digital Marketing Experts</h2>
        <p>
          Reach Out for Tailored Strategies and Results-Driven Solutions.
          <br />
          Let's Elevate Your Online Presence Together
        </p>
      </div>

      <div className="contact-form">
        <form>
          <div className="form-fields">
            <div className="left-fields">

              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Enter your name" />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input type="tel" placeholder="Enter your Number" />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your Email" />
              </div>

            </div>

            <div className="right-field">
              <label>Message</label>
              <textarea placeholder="Enter your Message"></textarea>
            </div>
          </div>

          <button type="submit" className="contact-btn">
            Get started
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
