import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";
import RoomCard from "./RoomCard.jsx";

const Rooms = () => {
  const [params] = useSearchParams();
  const [rooms, setRooms] = useState([]);
  const [filters, setFilters] = useState({
    keyword: "", city: params.get("city") || "",
    minRent: "", maxRent: "", roomType: "", suitableFor: "", furnished: "",
  });

  const load = async (f) => {
    try {
      const query = Object.fromEntries(Object.entries(f).filter(([, v]) => v));
      const { data } = await api.get("/room/getall", { params: query });
      setRooms(data.rooms);
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  useEffect(() => {
    load(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const change = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const search = (e) => {
    e.preventDefault();
    load(filters);
  };

  const reset = () => {
    const empty = { keyword: "", city: "", minRent: "", maxRent: "", roomType: "", suitableFor: "", furnished: "" };
    setFilters(empty);
    load(empty);
  };

  return (
    <div>
      <h2>Available Rooms</h2>

      <form className="filters" onSubmit={search}>
        <input name="keyword" placeholder="Search (title / area)" value={filters.keyword} onChange={change} />
        <input name="city" placeholder="City" value={filters.city} onChange={change} />
        <input name="minRent" type="number" placeholder="Min rent" value={filters.minRent} onChange={change} />
        <input name="maxRent" type="number" placeholder="Max rent" value={filters.maxRent} onChange={change} />

        <select name="roomType" value={filters.roomType} onChange={change}>
          <option value="">Room type</option>
          {["Single", "Double", "PG", "1BHK", "2BHK"].map((t) => <option key={t}>{t}</option>)}
        </select>

        <select name="suitableFor" value={filters.suitableFor} onChange={change}>
          <option value="">Suitable for</option>
          {["Gents", "Ladies", "Family"].map((t) => <option key={t}>{t}</option>)}
        </select>

        <select name="furnished" value={filters.furnished} onChange={change}>
          <option value="">Furnished?</option>
          <option>Yes</option>
          <option>No</option>
        </select>

        <button className="btn">Search</button>
        <button type="button" className="btn btn-outline" onClick={reset}>Reset</button>
      </form>

      {rooms.length === 0 ? (
        <p className="center muted">Koi room nahi mila.</p>
      ) : (
        <div className="grid">
          {rooms.map((r) => <RoomCard key={r._id} room={r} />)}
        </div>
      )}
    </div>
  );
};

export default Rooms;