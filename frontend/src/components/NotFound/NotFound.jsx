import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="center">
    <h1>404</h1>
    <p>Ye page nahi mila.</p>
    <Link to="/" className="btn">Home par jao</Link>
  </div>
);

export default NotFound;