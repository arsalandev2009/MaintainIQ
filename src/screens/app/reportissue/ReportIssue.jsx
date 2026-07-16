import React, { useState } from "react";
import { Header, Footer } from "../../../component/component";
import { supabase } from "../../../utils/supabase";

function ReportIssue() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    issueType: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    
    e.preventDefault();
const {data,error}=await supabase.from('DATA').insert({name:formData.name,email:formData.email,description:formData.description,issuetype:formData.issueType})


if(error){

  alert(error.message);
return;
}
alert('Issue Reported Successfully!')

    setFormData({
      name: "",
      email: "",
      issueType: "",
      description: "",
    });
  };

  return (
    <>
      <Header />

      <section className="container py-5">

        <div className="text-center mb-5">

          <span className="badge bg-primary fs-6">
            Report an Issue
          </span>

          <h1 className="display-5 fw-bold mt-3">
            Asset Complaint Form
          </h1>

          <p className="text-muted">
            Fill in the details below to report an issue. Our technician
            will review your complaint as soon as possible.
          </p>

        </div>

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <div className="card shadow border-0">

              <div className="card-body p-4">

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="form-label">
                      Your Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Email
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Issue Type
                    </label>

                    <select
                      className="form-select"
                      name="issueType"
                      value={formData.issueType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select Issue
                      </option>

                      <option>
                        Hardware Problem
                      </option>

                      <option>
                        Software Problem
                      </option>

                      <option>
                        Electrical Issue
                      </option>

                      <option>
                        Network Issue
                      </option>

                      <option>
                        Other
                      </option>

                    </select>
                  </div>

                  <div className="mb-4">

                    <label className="form-label">
                      Describe the Problem
                    </label>

                    <textarea
                      rows="5"
                      className="form-control"
                      placeholder="Explain the issue..."
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    ></textarea>

                  </div>

                  <button
                    className="btn btn-primary w-100 py-2"
                  >
                    Submit Report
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

export default ReportIssue;