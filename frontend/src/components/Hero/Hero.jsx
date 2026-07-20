import "./Hero.css";

function Hero({ openSignup }) {
  return (
    <section className="hero">

      <p className="hero-tag">
        CONSTRUCTION INTELLIGENCE PLATFORM
      </p>

      <h1>
        See risk across quality,
        <br />
        cost and resources before
        <br />
        it becomes a problem
        <br />
        on site
      </h1>

      <p className="hero-text">
        AI/ML models trained on historical project data forecast
        overruns, defects and waste from the data you already
        collect—with an actionable report for every prediction.
      </p>

      <div className="hero-buttons">

        <button
          className="primary"
          onClick={openSignup}
        >
          Start Free
        </button>

        <button
          className="secondary"
          type="button"
        >
          Book a Walkthrough
        </button>

      </div>

    </section>
  );
}

export default Hero;