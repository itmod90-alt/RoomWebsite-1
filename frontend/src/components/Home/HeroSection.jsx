import { useState } from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const search = (e) => {
    e.preventDefault();
    navigate(`/rooms${city ? `?city=${encodeURIComponent(city)}` : ""}`);
  };

  return (
    <section className="hero">
      <h1>Apne liye sahi Room / PG dhundo</h1>
      <p>Owner se seedha baat karo, bina broker ke.</p>
      <form className="hero-search" onSubmit={search}>
        <input
          placeholder="City likho (jaise Jaipur, Udaipur)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn">Search</button>
      </form>
    </section>
  );
};

export default HeroSection;