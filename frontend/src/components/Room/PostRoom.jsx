import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";

const FACILITIES = ["WiFi", "AC", "Food", "Parking", "Geyser", "Attached Bath", "Laundry"];

const PostRoom = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", city: "", area: "", address: "",
    rent: "", deposit: "", roomType: "Single", suitableFor: "Gents", furnished: "No",
  });
  const [facilities, setFacilities] = useState([]);
  const [images, setImages] = useState([]);
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleFacility = (f) =>
    setFacilities((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  const pickImages = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      toast.error("Maximum 5 images");
      e.target.value = "";
      return;
    }
    setImages(files);
  };

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("facilities", facilities.join(","));
    images.forEach((img) => fd.append("images", img));

    try {
      setBusy(true);
      const { data } = await api.post("/room/post", fd);
      toast.success(data.message);
      navigate("/room/me");
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="form-box">
      <h2>Post New Room</h2>
      <form onSubmit={submit}>
        <label>Title</label>
        <input name="title" value={form.title} onChange={change} required />

        <label>Description (min 20 characters)</label>
        <textarea name="description" rows="4" value={form.description} onChange={change} required />

        <div className="row">
          <div><label>City</label><input name="city" value={form.city} onChange={change} required /></div>
          <div><label>Area</label><input name="area" value={form.area} onChange={change} required /></div>
        </div>

        <label>Full Address</label>
        <input name="address" value={form.address} onChange={change} required />

        <div className="row">
          <div><label>Rent (₹/month)</label><input type="number" name="rent" value={form.rent} onChange={change} required /></div>
          <div><label>Deposit (₹)</label><input type="number" name="deposit" value={form.deposit} onChange={change} /></div>
        </div>

        <div className="row">
          <div>
            <label>Room Type</label>
            <select name="roomType" value={form.roomType} onChange={change}>
              {["Single", "Double", "PG", "1BHK", "2BHK"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label>Suitable For</label>
            <select name="suitableFor" value={form.suitableFor} onChange={change}>
              {["Gents", "Ladies", "Family"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label>Furnished</label>
            <select name="furnished" value={form.furnished} onChange={change}>
              <option>No</option>
              <option>Yes</option>
            </select>
          </div>
        </div>

        <label>Facilities</label>
        <div className="checks">
          {FACILITIES.map((f) => (
            <label key={f} className="check">
              <input type="checkbox" checked={facilities.includes(f)} onChange={() => toggleFacility(f)} />
              {f}
            </label>
          ))}
        </div>

        <label>Photos (max 5, JPG/PNG/WEBP)</label>
        <input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={pickImages} />

        <button className="btn full" disabled={busy}>
          {busy ? "Posting..." : "Post Room"}
        </button>
      </form>
    </div>
  );
};

export default PostRoom;