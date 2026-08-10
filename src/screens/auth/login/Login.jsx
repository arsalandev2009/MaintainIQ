import { useState } from "react";
import { Header, Footer } from "../../../component/component";
import { Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Supabase Login Here
  };

  return (
    <>
      <Header />

      <section className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-5 col-md-7">

            <div className="card border-0 shadow">

              <div className="card-body p-5">

                <div className="text-center mb-4">


                  <h2 className="fw-bold mt-3">
                    Welcome Back
                  </h2>

                  <p className="text-muted">
                    Login to your MaintainIQ account.
                  </p>

                </div>

                <form onSubmit={handleSubmit}>


<div className="mb-3">
  <label className="form-label">Role</label>

  <select className="form-select" required>
    <option value="">Select Role</option>
    <option value="technician">Technician</option>
    <option value="admin">Admin</option>
  </select>
</div>

                  <div className="mb-3">


                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />

                  </div>

                  <div className="mb-3">

                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Enter your password"
                      required
                    />

                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-2">

                    <div className="form-check">

                      <input
                        className="form-check-input"
                        type="checkbox"
                        onChange={() =>
                          setShowPassword(!showPassword)
                        }
                      />

                      <label className="form-check-label">
                        Show Password
                      </label>

                    </div>

                  </div>
<div className="d-flex gap-2 justify-content-center mt-3 mb-3">
  <span className="text-muted">
    Don't have an account? 
  </span>

  <Link
    to="/signup"
    className="text-decoration-none fw-semibold"
  >
     Sign Up
  </Link>
</div>

                  <button
                    className="btn btn-primary w-100 py-2"
                  >
                    Login
                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Login;