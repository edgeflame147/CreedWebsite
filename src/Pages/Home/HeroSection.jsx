import Typewriter from "../../Typewriter";
import { scroller } from "react-scroll";

export default function HeroSection() {
  const scrollToSkills = () => {
    scroller.scrollTo("mySkills", {
      smooth: true,
      duration: 500,
      offset: -70,
    });
  };

  return (
    <section id="heroSection" className="hero--section">
      <div className="hero--section--content--box">
        <div className="hero--section--content">
          <p className="section--title">Hi, I'm Lillian ... </p>
          <h1 className="hero--section--title">
             {/* <span className="hero--section-title--color">Full Stack</span>{" "}
            <br />
            Developer */}
            {/* <span className="hero--section-title--color">Welcome To <br />My Creed ...</span>{" "} */}
            <Typewriter text="Welcome To My Creed" speed={100} pause={2000} />
          </h1>
          <p className="hero--section-description"></p>
        </div>
        <button className="btn btn-primary" onClick={scrollToSkills}>--{">"}</button>
      </div>
      <div className="hero--section--img">
        {/* <img src="./img/hero_img.png" alt="Hero Section" /> */}
      </div>
    </section>
  );
}
