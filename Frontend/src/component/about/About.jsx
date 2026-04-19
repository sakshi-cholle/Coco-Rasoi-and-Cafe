import React from "react";
import cafe from "./cafe.png";
import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-hero">
        <h1>Coco Rasoi & Cafe</h1>
        <p>
          A journey from engineering classrooms to building a space
          where coffee, food, and creativity come together.
        </p>
      </div>

      <div className="about-container">

        <div className="about-text">
          <h2>Our Story</h2>

          <p>
            I am an engineering student with a strong passion for innovation,
            creativity, and entrepreneurship. During late-night study sessions,
            coffee became more than just a drink — it became inspiration.
          </p>

          <p>
            Coco Rasoi and Cafe was created with a simple vision:
            to build a welcoming space for students, families, and dreamers.
          </p>

        </div>

        <div className="about-image">
          <img src={cafe} alt="Coco Rasoi and Cafe" />
        </div>

      </div>

    </section>
  );
}

export default About;