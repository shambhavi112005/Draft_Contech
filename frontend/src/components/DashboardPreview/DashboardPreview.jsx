import "./DashboardPreview.css";
import { UploadCloud } from "lucide-react";

function DashboardPreview() {
  return (
    <section className="dashboard-preview">

      <div className="upload-box">

        <div className="upload-content">

          <div className="upload-icon">
                <UploadCloud size={60} />
            </div>

          <p>
            Drop a site photo
            <br />
            (e.g. slab or wall with a visible crack)
          </p>

        </div>

      </div>

      <div className="prediction-box">

        <p className="prediction-tag">
          QUALITY • CRACK INTELLIGENCE
        </p>

        <h2>Detected from a single site photo</h2>

        <p className="prediction-description">

          The model locates the crack,
          classifies its type and scores
          severity — no manual measurement.

        </p>

        <div className="prediction-row">

          <span>Type</span>

          <strong>Structural, shear</strong>

        </div>

        <div className="prediction-row">

          <span>Severity</span>

          <strong className="danger">

            Level 4 of 5

          </strong>

        </div>

        <div className="prediction-row">

          <span>Recommendation</span>

          <strong>

            Structural review within 7 days

          </strong>

        </div>

      </div>

    </section>
  );
}

export default DashboardPreview;