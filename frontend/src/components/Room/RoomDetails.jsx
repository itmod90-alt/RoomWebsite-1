import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { api, errMsg } from "../../api.js";
import { useAuth } from "../../Context.jsx";
import SendInquiry from "../Inquiry/SendInquiry.jsx";

const RoomDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [room, setRoom] = useState(null);
  const [img, setImg] = useState(0);

  useEffect(() => {
    api
      .get(`/room/${id}`)
      .then((r) => setRoom(r.data.room))
      .catch((e) => toast.error(errMsg(e)));
  }, [id]);

  if (!room) return <p className="center">Loading...</p>;

  return (
    <div className="details">
      <div className="gallery">
        {room.images.length > 0 ? (
          <>
            <img className="main-img" src={room.images[img].url} alt={room.title} />
            <div className="thumbs">
              {room.images.map((im, i) => (
                <img
                  key={im.public_id}
                  src={im.url}
                  alt=""
                  className={i === img ? "active" : ""}
                  onClick={() => setImg(i)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="no-img big">No Image</div>
        )}
      </div>

      <div className="info">
        <h1>{room.title}</h1>
        <p className="muted">📍 {room.address}, {room.area}, {room.city}</p>
        <p className="rent big-rent">₹{room.rent} <small>/ month</small></p>
        <p>Deposit: ₹{room.deposit}</p>

        <div className="tags">
          <span>{room.roomType}</span>
          <span>{room.suitableFor}</span>
          <span>Furnished: {room.furnished}</span>
          <span className={room.isAvailable ? "green" : "red"}>
            {room.isAvailable ? "Available" : "Not available"}
          </span>
        </div>

        {room.facilities?.length > 0 && (
          <>
            <h3>Facilities</h3>
            <div className="tags">
              {room.facilities.map((f) => <span key={f}>{f}</span>)}
            </div>
          </>
        )}

        <h3>Description</h3>
        <p>{room.description}</p>

        <h3>Owner</h3>
        <p>{room.postedBy?.name}</p>

        {!user && (
          <p className="notice">
            Inquiry bhejne ke liye <Link to="/login">Tenant login</Link> karo.
          </p>
        )}
        {user?.role === "Tenant" && room.isAvailable && <SendInquiry roomId={room._id} />}
        {user?.role === "Owner" && <p className="notice">Owner account se inquiry nahi bhej sakte.</p>}
      </div>
    </div>
  );
};

export default RoomDetails;