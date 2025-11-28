export default function AboutMe() {
  return (
    <section id="AboutMe" className="about--section">
      <div className="about--section--img">
        <img src="./img/the_creed_project.png" alt="About Me" />
      </div>
      <div className="hero--section--content--box about--section--box">
        <div className="hero--section--content">
          <p className="section--title">About</p>
          <h1 className="skills-section--heading">The Creed Project</h1>
          <p className="hero--section-description">
            Creed -- a set of beliefs and aims that guide someone's actions.
          </p>
          <p className="hero--section-description">
            In an ever increasingly competitive world, most personal websites are packed with countless
            accomplishments and portfolios. However, rarely are we able to reflect on why we do what we do...
          </p>
          <p className="hero--section-description">
            Coming up with our own influences, which then guide our values, hopeful future qualities, and the 
            difference we hope to make, can then hopefully help someone think about themselves as a person, rather
            than just an image.
          </p>
        </div>
      </div>
    </section>
  );
}
