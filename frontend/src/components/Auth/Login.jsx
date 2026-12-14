import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";
import { useAuth } from "../../Context.jsx";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "", role: "Tenant" });
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/user/login", form);
      setUser(data.user);
      toast.success(data.message);
      navigate("/");
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <label>Role</label>
        <select name="role" value={form.role} onChange={change}>
          <option value="Tenant">Tenant</option>
          <option value="Owner">Owner</option>
        </select>

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={change} required />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={change} required />

        <button className="btn full">Login</button>
      </form>
      <p>Naya user? <Link to="/register">Register karo</Link></p>
    </div>
  );
};

export default Login;