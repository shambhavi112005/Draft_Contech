import "./PortfolioPreview.css";

function PortfolioPreview() {
  return (
    <section className="portfolio">

      <div className="portfolio-header">
        <p>PORTFOLIO OVERVIEW</p>
        <p>LAST RUN • TODAY, 09:14</p>
      </div>

      <div className="portfolio-cards">

        {/* CARD 1 */}

        <div className="portfolio-card dark">

          <span className="small red">
            QUALITY • HIGH RISK
          </span>

          <h3>Crack Severity</h3>

          <h1>Level 4</h1>

          <p>Tower B, floor 6 slab</p>

        </div>

        {/* CARD 2 */}

        <div className="portfolio-card">

          <span className="small blue">
            FINANCE • WATCH
          </span>

          <h3>Budget Overrun</h3>

          <h1 className="orange">+8.4%</h1>

          <p>Forecast vs approved budget</p>

        </div>

        {/* CARD 3 */}

        <div className="portfolio-card">

          <span className="small green">
            RESOURCE • ON TRACK
          </span>

          <h3>Material Waste</h3>

          <h1 className="greenText">2.1%</h1>

          <p>Cement, within tolerance</p>

        </div>

      </div>

    </section>
  );
}

export default PortfolioPreview;