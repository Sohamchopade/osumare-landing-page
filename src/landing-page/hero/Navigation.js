import React from "react";
import "./Navigation.css";

function Navigation() {
return (
    <> 
      <div className="container mt-5 navigation-section">
        <div className="row mt-5">

<h2 style={{textAlign:  'center'}}> Driving Property Inquiries to Conversions</h2>
<p style={{textAlign: 'center'}}>Streamlined Strategies for Real Estate Success </p>

 <br/>
  <br/>
<div className="col-12 col-md-6 mt-5">
   <img src="/images/huse.png" alt="" className="img-fluid" style={{ width:'70%' ,height:'95%',marginLeft:'100px'}} />
</div>

<div className="col-12 col-md-6 mt-5">
    <br/>
    <br/>
  <h3>Optimized Path to Property Purchase</h3>
  <br/>
    
  <p>In the dynamic realm of real estate, the journey from a<br/> property inquiry to a successful conversion demands a well-<br/>
  crafted approach. At Osumare, we specialize in guiding<br/>
   potential buyers through this journey seamlessly,<br/>
    maximizing inquiries-turned-conversions with expert strategies.</p>
  <button className="btn btn-primary">Get Started</button>
</div>


<h2 style={{textAlign: 'center', marginTop: '50px'}}>Driving Property Inquiries to Conversions</h2>
 
 
  <div className="col-12 col-md-6 mt-5 conversion-card">
  <img src="/images/cta.png" alt="" />
  <h4>Call-to-Action Optimization</h4>
  <p>
    Our carefully crafted CTAs guide potential buyers<br/>
    through the property journey, enhancing engagement<br/>
    and conversion rates.
  </p>
</div>

<div className="col-12 col-md-6 mt-5 conversion-card">
  <img src="/images/landing.png" alt="" />
  <h4>Landing Page Efficiency</h4>
  <p>
    Tailored landing pages are designed for maximum<br/>
    property lead conversion. They provide seamless user<br/>
    experiences and clear pathways for inquiry submission.
  </p>
</div>

<div className="col-12 col-md-6 mt-5 conversion-card"style={{BorderRadius:'10px'}}>
  <img src="/images/social.png" alt="" />
  <h4>Social Proof Utilization</h4>
  <p>
    Leverage the power of testimonials and success stories<br/>
    from satisfied buyers to build trust and credibility,<br/>
    encouraging hesitant prospects to take action.
  </p>
</div>

<div className="col-12 col-md-6 mt-5 conversion-card">
  <img src="/images/mobile.png" alt="" />
  <h4>Mobile-Friendly Experience</h4>
  <p>
    With a responsive design approach, our strategies<br/>
    ensure a seamless browsing experience across all<br/>
    devices. This responsiveness enhances engagement<br/>
    and conversions by accommodating the preferences of<br/>
    on-the-go property seekers.
  </p>
</div>


        </div>
     </div>
     </>
  );
}

export default Navigation;