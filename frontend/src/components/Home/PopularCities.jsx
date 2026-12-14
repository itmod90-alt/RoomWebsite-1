import { Link } from "react-router-dom";

const cities = ["Jaipur", "Udaipur", "Jodhpur", "Kota", "Delhi", "Indore"];

const PopularCities = () => (
  <section className="section">
    <h2>Popular Cities</h2>
    <div className="city-grid">
      {cities.map((c) => (
        <Link key={c} to={`/rooms?city=${c}`} className="city-card">
          📍 {c}
        </Link>
      ))}
    </div>
  </section>
);

export default PopularCities;