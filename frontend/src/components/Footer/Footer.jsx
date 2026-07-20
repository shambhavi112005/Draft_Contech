import "./Footer.css";

function Footer({ openSignup }) {
  return (
    <footer>

      <section className="cta">

        <h2>
          Ready to forecast risk across your sites?
        </h2>

        <p>
          Start free, or talk to the team building this platform.
        </p>

        <div className="cta-buttons">

          <button
            className="cta-primary"
            onClick={openSignup}
          >
            Start Free
          </button>

          <button className="cta-secondary">
            Request a demo
          </button>

        </div>

      </section>

      <div className="footer-bottom">

        <p>© 2026 ConTech Intelligence</p>

        <div>

          <a href="#">Segments</a>

          <a href="#">About</a>

          <a href="#">Log in</a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;