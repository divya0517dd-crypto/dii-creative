import { useState } from "react";

function App() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="page">

      <nav className="nav">
        <h2>DII<span>.</span></h2>

        <div className={menu ? "links show" : "links"}>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>

        <button onClick={() => setMenu(!menu)}>☰</button>
      </nav>

      <section id="home" className="hero">
        <div>
          <p>CREATIVE DIGITAL STUDIO</p>

          <h1>
            Ideas that
            <span> make an impact.</span>
          </h1>

          <p className="text">
            We create meaningful digital experiences
            for modern brands.
          </p>

          <a href="#work" className="btn">
            Explore Work →
          </a>
        </div>

        <div className="hero-box">
          <h3>DII</h3>
          <p>Design • Digital • Ideas</p>
        </div>
      </section>

      <section id="services" className="section">
        <p>SERVICES</p>
        <h2>What we do.</h2>

        <div className="cards">

  <div>
    <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80" alt="Brand design" />
    <h3>Brand Identity</h3>
  </div>

  <div>
    <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80" alt="Digital design" />
    <h3>Digital Design</h3>
  </div>

  <div>
    <img src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=600&q=80" alt="Creative strategy" />
    <h3>Creative Strategy</h3>
  </div>

  <div>
    <img src="https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80" alt="Web development" />
    <h3>Web Development</h3>
  </div>

</div>
      </section>

      <section id="about" className="about">
        <p>ABOUT DII</p>
        <h2>We turn ideas into experiences.</h2>
        <p>
          Strategy, design and technology combined
          to create memorable digital products.
        </p>
      </section>

      <section id="work" className="work">
        <h2>Selected Work</h2>
        <div className="stats">
          <b>120+<small> Projects</small></b>
          <b>42<small> Clients</small></b>
          <b>96%<small> Satisfaction</small></b>
        </div>
      </section>

      <footer id="contact">
        <h2>DII.</h2>
        <p>Let's create something great.</p>
      </footer>

    </div>
  );
}

export default App;