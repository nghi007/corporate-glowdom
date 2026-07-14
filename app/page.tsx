import Image from "next/image";

const Arrow = () => <span aria-hidden="true">↗</span>;

const products = [
  {
    number: "01",
    name: "Smartlab",
    tag: "SOVEREIGN HARDWARE",
    copy: "Solar-ready, offline-capable AI education infrastructure built for the realities of African schools.",
    link: "Explore Smartlab",
  },
  {
    number: "02",
    name: "Elyambala AI",
    tag: "CORPORATE INTELLIGENCE",
    copy: "An intelligence platform turning institutional knowledge and data into faster, better decisions.",
    link: "Discover Elyambala",
  },
  {
    number: "03",
    name: "Relematsela",
    tag: "INDIGENOUS LEARNING",
    copy: "Open educational resources for Grade R–3, rooted in local language, culture and context.",
    link: "View Relematsela",
  },
  {
    number: "04",
    name: "Glowgent",
    tag: "AI FOR ENTERPRISE",
    copy: "An AI co-founder for SMEs—built to help African businesses execute, sell and grow with precision.",
    link: "Meet Glowgent",
  },
];

const audiences = [
  ["Governments", "Build sovereign public-sector intelligence and national capability."],
  ["Companies", "Transform operations, knowledge and decision-making with enterprise AI."],
  ["Schools", "Deploy resilient digital learning where connectivity and energy are constrained."],
  ["Partners", "Co-build infrastructure, research and scalable regional programmes."],
  ["Investors", "Back a long-horizon African intelligence company built to endure."],
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="IRCA Glowdom home">
          <Image src="/glowdom_logo.png" alt="IRCA Glowdom" width={94} height={62} priority />
        </a>
        <nav aria-label="Main navigation">
          <a href="#architecture">Architecture</a>
          <a href="#products">Products</a>
          <a href="#partners">Partner</a>
          <a href="#about">About</a>
        </nav>
        <a className="nav-cta" href="mailto:hello@irca-glowdom.africa">
          Enter the command room <Arrow />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> AFRICA’S AI COMMAND LAYER</p>
          <h1>Intelligence.<br /><em>Owned here.</em></h1>
          <p className="hero-lede">
            Glowdom builds the sovereign intelligence infrastructure that connects
            African hardware, data and decisions—designed for our context, governed
            by our priorities.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#architecture">Explore the architecture <Arrow /></a>
            <a className="text-link" href="#partners">Start a strategic conversation <Arrow /></a>
          </div>
        </div>

        <div className="command-visual" aria-label="Glowdom intelligence command layer diagram">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="core">
            <span>G</span>
            <small>SOVEREIGN<br />INTELLIGENCE</small>
          </div>
          <div className="satellite sat-one"><b>6</b><small>CORE<br />PILLARS</small></div>
          <div className="satellite sat-two"><b>4</b><small>PRODUCT<br />SYSTEMS</small></div>
          <div className="satellite sat-three"><b>40K+</b><small>LEARNERS<br />REACHED</small></div>
        </div>

        <div className="hero-foot">
          <span>BUILT IN NAMIBIA</span>
          <span>DESIGNED FOR ALKEBULAN</span>
          <span>BUILT FOR 100 YEARS</span>
        </div>
      </section>

      <section className="manifesto" id="about">
        <p className="section-kicker">THE MANDATE</p>
        <div>
          <h2>Africa will not rent its future.</h2>
          <p>We are building the command layer that lets institutions own their intelligence, strengthen their people and turn African data into African advantage.</p>
        </div>
      </section>

      <section className="architecture" id="architecture">
        <div className="section-heading">
          <div>
            <p className="section-kicker light">THE GLOWDOM ARCHITECTURE</p>
            <h2>Six pillars.<br />One command layer.</h2>
          </div>
          <p>Every layer reinforces the next—creating a sovereign system that moves from access to intelligence, and from intelligence to action.</p>
        </div>
        <div className="pillar-row">
          {[
            ["01", "Hardware", "AI-enabled devices and resilient learning infrastructure"],
            ["02", "Software", "Platforms, agents and institutional operating systems"],
            ["03", "Data", "Locally governed knowledge, models and insights"],
            ["04", "Energy", "Solar-ready systems built beyond the grid"],
            ["05", "Connectivity", "Offline-first access that works everywhere"],
            ["06", "Content", "African learning, language and cultural intelligence"],
          ].map(([n, title, copy]) => (
            <article className="pillar" key={title}>
              <span>{n}</span><h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="products" id="products">
        <div className="section-heading dark">
          <div><p className="section-kicker">THE PRODUCT SYSTEM</p><h2>From access<br />to intelligence.</h2></div>
          <p>Four connected products create one compounding ecosystem—from the classroom to the boardroom.</p>
        </div>
        <div className="product-list">
          {products.map((product) => (
            <article className="product" key={product.name}>
              <span className="product-number">{product.number}</span>
              <div><p className="product-tag">{product.tag}</p><h3>{product.name}</h3></div>
              <p className="product-copy">{product.copy}</p>
              <a href="#partners" aria-label={`${product.link}`}>{product.link} <Arrow /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="audience" id="partners">
        <div className="audience-intro">
          <p className="section-kicker light">CHOOSE YOUR PATH</p>
          <h2>One mission.<br /><em>Five ways in.</em></h2>
          <p>Choose the conversation that matches your mandate. Glowdom meets you at the point of action.</p>
        </div>
        <div className="audience-list">
          {audiences.map(([name, copy], i) => (
            <a href={`mailto:hello@irca-glowdom.africa?subject=${encodeURIComponent(name + " partnership enquiry")}`} key={name}>
              <span>0{i + 1}</span><div><h3>{name}</h3><p>{copy}</p></div><b>↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="origin">
        <div className="origin-mark">EXECUTE.</div>
        <div>
          <p className="section-kicker">THE ROOT</p>
          <blockquote>“In 2011, I walked away from lecturing to build for deaf youth. Zero salary. Five years. That is the origin of everything.”</blockquote>
          <p className="attribution">SEBULON DAVID <span>Founder & CEO, Glowdom Technologies</span></p>
        </div>
      </section>

      <section className="closing">
        <p className="section-kicker light">THE NEXT 100 YEARS START NOW</p>
        <h2>Build sovereign.<br /><em>Build to last.</em></h2>
        <p>Let’s create the intelligence infrastructure Africa will own, govern and compound for generations.</p>
        <a className="button primary" href="mailto:hello@irca-glowdom.africa">Start a strategic conversation <Arrow /></a>
      </section>

      <footer>
        <div className="footer-brand"><Image src="/glowdom_logo.png" alt="" width={130} height={85} /><p>Africa’s AI Command Layer.<br />Built in Namibia. Built for Alkebulan.</p></div>
        <div><p>EXPLORE</p><a href="#architecture">Architecture</a><a href="#products">Products</a><a href="#partners">Partner</a></div>
        <div><p>CONNECT</p><a href="https://www.irca-glowdom.africa">irca-glowdom.africa</a><a href="mailto:hello@irca-glowdom.africa">Email us</a></div>
        <div className="footer-end"><strong>EXECUTE.</strong><span>© 2026 IRCA Glowdom</span></div>
      </footer>
    </main>
  );
}
