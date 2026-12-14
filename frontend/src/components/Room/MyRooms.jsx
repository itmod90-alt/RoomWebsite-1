import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";
import RoomCard from "./RoomCard.jsx";

const MyRooms = () => {
  const [rooms, setRooms] = useState([]);

  const load = async () => {
    try {
      const { data } = await api.get("/room/getmyrooms");
      setRooms(data.rooms);
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggle = async (room) => {
    try {
      await api.put(`/room/update/${room._id}`, { isAvailable: !room.isAvailable });
      toast.success("Updated");
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Ye room delete karna hai?")) return;
    try {
      const { data } = await api.delete(`/room/delete/${id}`);
      toast.success(data.message);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <div>
      <h2>My Rooms</h2>
      {rooms.length === 0 ? (
        <p className="center muted">
          Abhi koi room nahi hai. <Link to="/room/post">Pehla room post karo</Link>
        </p>
      ) : (
        <div className="grid">
          {rooms.map((r) => (
            <RoomCard key={r._id} room={r}>
              <div className="actions">
                <button className="btn btn-outline" onClick={() => toggle(r)}>
                  {r.isAvailable ? "Mark Rented" : "Mark Available"}
                </button>
                <button className="btn btn-danger" onClick={() => remove(r._id)}>Delete</button>
              </div>
            </RoomCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRooms;