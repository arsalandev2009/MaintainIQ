import { useState } from "react";
import { Header, Footer } from "../../../component/component";
import { data, Link, Navigate, useNavigate } from "react-router-dom";
import { supabase } from "../../../utils/supabase";
import Swal from "sweetalert2";

function Signup() {

  const navigate=useNavigate()
  const [showPassword, setShowPassword] = useState(false);

  const [signupdata,setSignupData]=useState({email:'',password:''})

  const handleChange=(e)=>{
setSignupData({
  ...signupdata,
    [e.target.name]:e.target.value

})
  }

  const handleSubmit = async(e) => {
    e.preventDefault();

    const {data,error}= await supabase.auth.signUp({email:signupdata.email,password:signupdata.password})
    
    if(error){
        Swal.fire({
      icon: "error",
      title: "Signup Failed",
      text: error.message,
      confirmButtonColor: "#0d6efd",})
      return
    }
    await Swal.fire({
    icon: "success",
    title: "Account Created!",
    text: "Your account has been created successfully.",
    confirmButtonColor: "#0d6efd",
  });
  navigate('/login')
  };


  return (
    <>
      <Header />

      <section className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-5 col-md-7">

            <div className="card shadow border-0">

              <div className="card-body p-5">

                <div className="text-center mb-4">

                 

                  <h2 className="fw-bold mt-3">
                    Join MaintainIQ
                  </h2>

                  <p className="text-muted">
                    Create your account to access the maintenance system.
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
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your full name"
                      required
                      onChange={handleChange}
                    />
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
                      name="email"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Create a password"
                      required
                      onChange={handleChange}
                      name="password"
                    />
                  </div>

                  <div className="form-check mb-4">

                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="showPassword"
                      onChange={() =>
                        setShowPassword(!showPassword)
                      }
                    />

                    <label
                      className="form-check-label"
                      htmlFor="showPassword"
                    >
                      Show Password
                    </label>

                  </div>
<div className=" d-flex gap-2 justify-content-center  mt-3 mb-3">
  <span className="text-muted">
    You have an account? 
  </span>

  <Link
    to="/login"
    className="text-decoration-none fw-semibold"
  >
     Login 
  </Link>
</div>
                  <button
                    className="btn btn-primary w-100 py-2"
                  >
                    Create Account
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

export default Signup;