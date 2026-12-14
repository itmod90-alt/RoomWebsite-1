import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";
import { useAuth } from "../../Context.jsx";

const Register = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", role: "Tenant",
  });
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/user/register", form);
      setUser(data.user);
      toast.success(data.message);
      navigate("/");
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  return (
    <div className="auth-box">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <label>Role</label>
        <select name="role" value={form.role} onChange={change}>
          <option value="Tenant">Tenant (room dhundna hai)</option>
          <option value="Owner">Owner (room dena hai)</option>
        </select>

        <label>Name</label>
        <input name="name" value={form.name} onChange={change} required />

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={change} required />

        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={change} required />

        <label>Password (min 8 characters)</label>
        <input type="password" name="password" value={form.password} onChange={change} required minLength={8} />

        <button className="btn full">Register</button>
      </form>
      <p>Account hai? <Link to="/login">Login karo</Link></p>
    </div>
  );
};

export default Register;