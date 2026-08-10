import Hero from "../section/Hero/hero";
import AboutUs from "../section/About/AboutUs";
import AboutMe from "../section/Aboutsecond/AboutMe";
import Certificates from "../section/Certificate/Certificates";
import ContactUs from "../section/Contact/ContactUs";
import Experience  from "../section/Experience/Experience";


function Home() {
  return (
    <div className="main-hero-wrapper">
      <Hero />
      <AboutUs />
      <AboutMe />
      <Experience/>
      <Certificates />
      <ContactUs/>
      
    </div>
  );
}

export default Home;
