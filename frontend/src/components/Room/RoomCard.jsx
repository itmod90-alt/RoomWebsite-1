import { Link } from "react-router-dom";

const RoomCard = ({ room, children }) => (
  <div className="card">
    <Link to={`/room/${room._id}`}>
      {room.images?.[0] ? (
        <img src={room.images[0].url} alt={room.title} />
      ) : (
        <div className="no-img">No Image</div>
      )}
    </Link>
    <div className="card-body">
      <h3>{room.title}</h3>
      <p className="muted">📍 {room.area}, {room.city}</p>
      <p className="rent">₹{room.rent} <small>/ month</small></p>
      <div className="tags">
        <span>{room.roomType}</span>
        <span>{room.suitableFor}</span>
        {room.furnished === "Yes" && <span>Furnished</span>}
        {!room.isAvailable && <span className="red">Not available</span>}
      </div>
      {children}
    </div>
  </div>
);

export default RoomCard;