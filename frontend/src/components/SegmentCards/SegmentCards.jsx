import "./SegmentCards.css";
import { Wallet, ShieldCheck, Recycle } from "lucide-react";

function SegmentCards() {
  return (
    <section className="segments">

      <h2>Three segments, one platform</h2>

      <p className="segment-subtitle">
        Every prediction ships with a plain-language, actionable report
      </p>

      <div className="segment-grid">

        {/* Finance */}

        <div className="segment finance">

          <div className="segment-icon">
            <Wallet size={28} />
          </div>

          <h3>Finance</h3>

          <p>
            Forecast cost and schedule risk before it hits the budget.
          </p>

          <ul>
            <li>Budget overrun forecasting</li>
            <li>Estimate deviation tracking</li>
            <li>Schedule delay prediction</li>
          </ul>

        </div>

        {/* Quality */}

        <div className="segment quality">

          <div className="segment-icon">
            <ShieldCheck size={28} />
          </div>

          <h3>Quality</h3>

          <p>
            Catch structural and surface issues from site photos.
          </p>

          <ul>
            <li>Crack detection & severity</li>
            <li>Defect volume estimation</li>
          </ul>

        </div>

        {/* Resource */}

        <div className="segment resource">

          <div className="segment-icon">
            <Recycle size={28} />
          </div>

          <h3>Resource</h3>

          <p>
            Spot inefficient material use across the site.
          </p>

          <ul>
            <li>Material waste detection</li>
          </ul>

        </div>

      </div>

    </section>
  );
}

export default SegmentCards;