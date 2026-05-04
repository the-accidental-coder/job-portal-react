import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

const RegisterCandidate = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    full_name: "",
    experience_years: 0,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await register({
      ...form,
      role: "candidate",
    });

    navigate("/dashboard");
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card p-4 shadow-sm" style={{ width: "400px" }}>
        <h4 className="mb-3">Candidate Register</h4>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <input
            className="form-control mb-3"
            placeholder="Full Name"
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Experience Years"
            onChange={(e) =>
              setForm({
                ...form,
                experience_years: Number(e.target.value),
              })
            }
          />

          <button className="btn btn-primary w-100">Register</button>
        </form>
      </div>
    </div>
  );
};

export default RegisterCandidate;