import { Link } from "react-router-dom";


function NotFound() {
  return (
    <>
     

      <section
        className="container d-flex flex-column justify-content-center align-items-center text-center"
        style={{ minHeight: "80vh" }}
      >
        <h1
          className="fw-bold text-primary"
          style={{ fontSize: "120px" }}
        >
          404
        </h1>

        <h2 className="fw-bold mb-3">
          Oops! Page Not Found
        </h2>

        <p
          className="text-muted col-lg-6"
        >
          The page you are looking for doesn't exist or the URL is incorrect.
          Please check the address or return to the homepage.
        </p>

        <div className="mt-4 d-flex gap-3 flex-wrap justify-content-center">

          <Link
            to="/"
            className="btn btn-primary px-4"
          >
            Back to Home
          </Link>

        

        </div>

      </section>

     
    </>
  );
}

export default NotFound;