import React from "react";

export default function HeroSection() {
  return (
    <section className="section hero">
      <div className="mainImage">
        <img src="src/assets/Croissant2.png" alt="croissant2" />
      </div>

      <div className="heading-text">
        <span className="branding">👌 Hi there, I'm SidiqWicak</span>
        <h1>I build worderful products</h1>
        <h6>I'm a Baker and Student of Full Stack Software Development, turning flour into art and ideas into functional digital experiences. I believe both baking and coding require patience, structure, and a touch of creativity.</h6>

        <span className="description">
          <li>Baker</li>
          <li>Full Stack Software Development Student</li>
        </span>
      </div>
    </section>
  );
}
