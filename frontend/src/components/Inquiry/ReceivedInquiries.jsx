import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";

const ReceivedInquiries = () => {
  const [list, setList] = useState([]);

  const load = async () => {
    try {
      const { data } = await api.get("/inquiry/owner/getall");
      setList(data.inquiries);
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id, status) => {
    try {
      await api.put(`/inquiry/status/${id}`, { status });
      toast.success(`Inquiry ${status}`);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Inquiry delete karni hai?")) return;
    try {
      await api.delete(`/inquiry/delete/${id}`);
      toast.success("Deleted");
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <div>
      <h2>Received Inquiries</h2>
      {list.length === 0 && <p className="center muted">Abhi koi inquiry nahi aayi.</p>}
      <div className="list">
        {list.map((i) => (
          <div key={i._id} className="list-item">
            <div>
              <h3>
                {i.roomId ? <Link to={`/room/${i.roomId._id}`}>{i.roomId.title}</Link> : "Room deleted"}
              </h3>
              <p><b>{i.name}</b> · 📞 {i.phone} · ✉️ {i.email}</p>
              <p>{i.message}</p>
              <small className="muted">{new Date(i.createdAt).toLocaleString()}</small>
            </div>
            <div className="side">
              <span className={`status ${i.status}`}>{i.status}</span>
              {i.status === "Pending" && (
                <div className="actions">
                  <button className="btn" onClick={() => setStatus(i._id, "Accepted")}>Accept</button>
                  <button className="btn btn-danger" onClick={() => setStatus(i._id, "Rejected")}>Reject</button>
                </div>
              )}
              <button className="btn btn-outline" onClick={() => remove(i._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReceivedInquiries;