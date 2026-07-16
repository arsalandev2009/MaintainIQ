import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-5">

        <div className="row gy-4">

          {/* Company */}
          <div className="col-md-5">
            <h3 className="fw-bold text-primary">MaintainIQ</h3>

            <p className="text-light-emphasis mt-3">
              AI-powered QR maintenance platform that helps organizations
              manage assets, report issues instantly, assign technicians,
              and maintain complete maintenance history.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3">
            <h5 className="fw-bold">Quick Links</h5>

            <ul className="list-unstyled mt-3">

              <li className="mb-2">
                <Link
                  to="/"
                  className="text-decoration-none text-light-emphasis"
                >
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  to="/login"
                  className="text-decoration-none text-light-emphasis"
                >
                  Admin Login
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className="text-decoration-none text-light-emphasis"
                >
                  Technician Login
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4">
            <h5 className="fw-bold">Contact</h5>

            <p className="text-light-emphasis mt-3 mb-2">
              📧 support@maintainiq.com
            </p>

            <p className="text-light-emphasis mb-2">
              📞 +92 316 3031163
            </p>

            <p className="text-light-emphasis">
              📍 Karachi, Pakistan
            </p>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        <div className="text-center">
          <small className="text-light-emphasis">
            © 2026 MaintainIQ. All Rights Reserved.
          </small>
        </div>

      </div>
    </footer>
  );
}

export default Footer;