import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how-it-works">

      <h2>How it works</h2>

      <p className="how-subtitle">
        From historical data to a decision, in three steps
      </p>

      <div className="steps">

        <div className="step">

          <div className="step-icon">🗄️</div>

          <h3>1. Feed in historical data</h3>

          <p>
            Past budgets, schedules, inspections and site photos —
            the record you already have.
          </p>

        </div>

        <div className="step">

          <div className="step-icon">⚙️</div>

          <h3>2. AI/ML predicts outcomes</h3>

          <p>
            Models trained on that history forecast overruns,
            delay, defect and waste risk.
          </p>

        </div>

        <div className="step">

          <div className="step-icon">📋</div>

          <h3>3. Get an actionable report</h3>

          <p>
            Severity, driver and recommended next step
            for every flagged prediction.
          </p>

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;