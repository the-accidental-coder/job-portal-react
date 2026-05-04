import { useNavigate } from "react-router-dom";

const ChooseRole = () => {
  const navigate = useNavigate();

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="container">
        <div className="row justify-content-center g-4">
          
          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <h5>Are you hiring?</h5>
              <p className="text-muted">Register as a company</p>
              <button
                className="btn btn-primary mt-auto"
                onClick={() => navigate("/register/company")}
              >
                Continue as Company
              </button>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 h-100 shadow-sm">
              <h5>Looking for a job?</h5>
              <p className="text-muted">Register as a candidate</p>
              <button
                className="btn btn-primary mt-auto"
                onClick={() => navigate("/register/candidate")}
              >
                Continue as Candidate
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ChooseRole;