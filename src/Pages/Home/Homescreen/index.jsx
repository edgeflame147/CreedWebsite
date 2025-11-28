import AboutMe from "../AboutMe";
import ContactMe from "../ContactMe";
import Footer from "../Footer";
import HeroSection from "../HeroSection";
import MyPortfolio from "../MyPortfolio";
// import RelevantLinks from "../MyPortfolio";
import MySkills from "../MySkills";
import StackingOnExistingComponent from "../Stacking";
// import Testimonial from "../Testimonials";

export default function Home() {
  return (
    <>
       <HeroSection />
      <MySkills />
      <AboutMe />
      <MyPortfolio />
      {/* <Testimonial /> */}
      {/* <StackingOnExistingComponent /> */}
      <ContactMe />
      <Footer />
    </>
  );
}
