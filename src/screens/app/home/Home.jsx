import React from "react";
import { Footer, Header } from "../../../component/component";
import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";


function Home() {

  const navigate=useNavigate()

  return (
    <>
      <Header />

      {/* Hero */}
{/* Hero */}
<section className="container py-5">
  <div className="row align-items-center g-4">

    {/* Left */}
    <div className="col-lg-6 text-center text-lg-start">

      <span className="badge bg-primary mb-3 fs-6">
        Smart Asset Management
      </span>

      <h1 className="fw-bold display-5">
        AI-Powered QR Maintenance System
      </h1>

      <p className="lead text-muted mt-3">
        MaintainIQ helps organizations manage assets using QR codes,
        report issues instantly, assign technicians, and keep a complete
        maintenance history in one secure platform.
      </p>

      <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-2 mt-4">

        <span className="badge bg-light text-dark p-3">
          📱 QR Enabled
        </span>

        <span className="badge bg-light text-dark p-3">
          🤖 AI Assisted
        </span>

        <span className="badge bg-light text-dark p-3">
          🛠️ Easy Tracking
        </span>

      </div>

    </div>

    {/* Right */}
    <div className="col-lg-6 text-center">

      <img
        src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
        alt="Maintenance"
        className="img-fluid"
        style={{
          maxWidth: "320px",
          width: "80%",
          height: "auto",
        }}
      />

    </div>

  </div>
</section>





      {/* Features */}

      <section className="container py-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Why MaintainIQ?</h2>

          <p className="text-muted">
            Everything required to manage assets efficiently.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center p-4">
                <h1>📱</h1>
                <h5>QR Assets</h5>
                <p className="text-muted">
                  Every asset has its own QR code for instant reporting.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center p-4">
                <h1>🤖</h1>
                <h5>AI Issue Triage</h5>
                <p className="text-muted">
                  AI assists in identifying and organizing maintenance issues.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center p-4">
                <h1>🛠️</h1>
                <h5>Maintenance</h5>
                <p className="text-muted">
                  Assign technicians and track every repair easily.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center p-4">
                <h1>📊</h1>
                <h5>History</h5>
                <p className="text-muted">
                  Access complete maintenance records anytime.
                </p>
              </div>
            </div>
          </div>

        </div>

      </section>




      {/* About */}

      <section className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-8 text-center">

            <h2 className="fw-bold mb-4">
              About MaintainIQ
            </h2>

            <p className="text-muted fs-5">
              MaintainIQ is an intelligent maintenance management platform
              designed for organizations to monitor assets, receive QR-based
              issue reports, assign technicians, and maintain detailed repair
              records. It simplifies maintenance workflows and improves asset
              reliability.
            </p>

          </div>

        </div>

      </section>



<section className="container d-flex flex-column mt-3 align-items-center text-center">
  <h2 className="fw-bold mb-3">
    Scan to Report
  </h2>

  <p className="text-muted fs-5">
    Scan this QR code to instantly report an issue with the asset. 
    Your complaint will be sent directly to our maintenance team for review.
  </p>

  <QRCode value="https://as-miq.vercel.app/reportissue" onClick={()=>{navigate('/reportissue')}}/>
</section>

      <Footer/>
    </>
  );
}

export default Home;