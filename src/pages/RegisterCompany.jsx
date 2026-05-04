import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

const RegisterCompany = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    full_name: "",
    company_name: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await register({
      ...form,
      role: "company",
    });

    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Company Register</h2>

      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setForm({...form, password: e.target.value})} />
      <input placeholder="Full Name" onChange={e => setForm({...form, full_name: e.target.value})} />
      <input placeholder="Company Name" onChange={e => setForm({...form, company_name: e.target.value})} />

      <button type="submit">Register</button>
    </form>
  );
};

export default RegisterCompany;