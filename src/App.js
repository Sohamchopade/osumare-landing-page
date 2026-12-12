 
import Navbar from "./landing-page/Navbar";
import Footer from "./landing-page/Footer";
import Hero from"./landing-page/hero/Hero";
import Real from "./landing-page/hero/Real";
import Services from "./landing-page/hero/Services";
import Landscape from "./landing-page/hero/Landscape";
import Navigation from "./landing-page/hero/Navigation";
import Experts from "./landing-page/hero/Experts";
import Pharmas from "./landing-page/hero/Pharmas";
import Contact from "./landing-page/hero/Contact";

function App() {
  return (
    <>
      <Navbar />
      
         
      <Hero />
      <Real/>
     
      <Services/>
      <Landscape/>
      <Navigation/>
      <Experts/>
      <Pharmas/>
      <Contact/>
      <Footer/>

     
    </>
  );
}

export default App;