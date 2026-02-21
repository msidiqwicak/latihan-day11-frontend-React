import React from 'react'

export default function Portofolio() {
  return (
    <section className="portfolio">
  <h2 className="section-title">Latest Work</h2>

  <div className="portfolio-grid">
    
    <div className="card">
      <img src="src/assets/bread1.jpeg" alt="bread1" />
      <h3>Bread</h3>
      <p>Danish</p>
    </div>

    <div className="card">
      <img src="src/assets/bread2.jpeg" alt="bread2" />
      <h3>Making</h3>
      <p>Buns</p>
    </div>

    <div className="card">
      <img src="src/assets/bread3.jpeg" alt="bread3" />
      <h3>is Both</h3>
      <p>Hot Dog Buns</p>
    </div>

    <div className="card">
      <img src="src/assets/bread4.jpeg" alt="bread4" />
      <h3>an Art</h3>
      <p>Pain de Chocolate</p>
    </div>

    <div className="card">
      <img src="src/assets/bread5.jpeg" alt="bread5" />
      <h3>and</h3>
      <p>Sausage Bread</p>
    </div>

    <div className="card">
      <img src="src/assets/Croissant.jpeg" alt="bread6" />
      <h3>and a Science</h3>
      <p>Croissant</p>
    </div>

  </div>
</section>
  )
}
