import { Link } from "react-router-dom";
import React from "react";
function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="container py-5">
        <div className="text-center">

          <h1 className="fw-bold display-4 text-primary">
            MaintainIQ
          </h1>

          <h4 className="mt-3">
            AI-Powered QR Maintenance & Asset History Platform
          </h4>

          <p className="text-muted mt-3 col-md-8 mx-auto">
            Manage assets, report issues through QR codes, track maintenance,
            and keep complete service history in one place.
          </p>

          <div className="mt-4">
            <Link to="/login?role=admin" className="btn btn-primary me-3 px-4">
              Admin Login
            </Link>

            <Link
              to="/login?role=technician"
              className="btn btn-outline-dark px-4"
            >
              Technician Login
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container py-5">
        <div className="row g-4">

          <div className="col-md-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h2>📱</h2>
                <h5>QR Assets</h5>
                <p className="text-muted">
                  Every asset has its own unique QR code.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h2>🤖</h2>
                <h5>AI Issue Triage</h5>
                <p className="text-muted">
                  AI helps identify and organize maintenance issues.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h2>🛠️</h2>
                <h5>Maintenance</h5>
                <p className="text-muted">
                  Technicians can inspect and resolve issues easily.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h2>📊</h2>
                <h5>Asset History</h5>
                <p className="text-muted">
                  View complete maintenance records anytime.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* About */}
      <div className="container py-5">
        <div className="text-center">
          <h2>About MaintainIQ</h2>

          <p className="text-muted mt-3 col-md-8 mx-auto">
            MaintainIQ is a smart maintenance management platform that allows
            organizations to manage assets, receive issue reports using QR
            codes, assign technicians, and maintain a complete repair history.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <p className="mb-1">
          <strong>MaintainIQ</strong>
        </p>

        <small>
          Scan • Report • Diagnose • Maintain
        </small>
      </footer>
    </>
  );
}

export default Home;