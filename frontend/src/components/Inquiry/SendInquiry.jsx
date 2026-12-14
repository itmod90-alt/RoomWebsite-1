import { useState } from "react";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";
import { useAuth } from "../../Context.jsx";

const SendInquiry = ({ roomId }) => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user.name, email: user.email, phone: user.phone, message: "",
  });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/inquiry/send", { ...form, roomId });
      toast.success(data.message);
      setForm({ ...form, message: "" });
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <h3>Owner ko inquiry bhejo</h3>
      <input name="name" value={form.name} onChange={change} placeholder="Name" required />
      <input name="email" type="email" value={form.email} onChange={change} placeholder="Email" required />
      <input name="phone" value={form.phone} onChange={change} placeholder="Phone" required />
      <textarea
        name="message" rows="3" maxLength={500}
        value={form.message} onChange={change}
        placeholder="Apna message likho..." required
      />
      <button className="btn full">Send Inquiry</button>
    </form>
  );
};

export default SendInquiry;