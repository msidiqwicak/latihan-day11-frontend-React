import croissant from "../assets/croissant.jpeg";

export default function ServiceSkill() {
  return (
    <section className="skill-section">
      <div className="skill-text">
        <h1>Skill</h1>
        <br />
        <h3>Artisan Baking & Craftsmanship</h3>
        <br />
        <p>
          <li>
            Slow-Fermentation Techniques: Expertise in traditional sourdough and
            artisanal breads, focusing on natural leavening for superior crust,
            texture, and digestibility.
          </li>
        </p>
        <br />
        <p>
          <li>
            Precision Viennoiserie: Mastery in the art of laminated doughs,
            producing high-quality croissants, danishes, and puff pastries with
            consistent flakiness and buttery flavor profiles.
          </li>
        </p>
        <br />
        <p>
          <li>
            Fine Patisserie & Confectionery: Specialized skills in creating
            delicate French-style pastries, tarts, and gourmet desserts that
            balance aesthetics with complex flavors.
          </li>
        </p>
      </div>

      <div className="skill-image">
        <img src={croissant} alt="Croissant" />
      </div>
    </section>
  );
}
