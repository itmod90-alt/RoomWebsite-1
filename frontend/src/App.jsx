import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./Context.jsx";
import Navbar from "./components/Layout/Navbar.jsx";
import Footer from "./components/Layout/Footer.jsx";
import Home from "./components/Home/Home.jsx";
import Login from "./components/Auth/Login.jsx";
import Register from "./components/Auth/Register.jsx";
import Rooms from "./components/Room/Rooms.jsx";
import RoomDetails from "./components/Room/RoomDetails.jsx";
import PostRoom from "./components/Room/PostRoom.jsx";
import MyRooms from "./components/Room/MyRooms.jsx";
import MyInquiries from "./components/Inquiry/MyInquiries.jsx";
import ReceivedInquiries from "./components/Inquiry/ReceivedInquiries.jsx";
import NotFound from "./components/NotFound/NotFound.jsx";

const Protected = ({ role, children }) => {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading...</p>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

const App = () => (
  <>
    <Navbar />
    <main className="page">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/room/post" element={<Protected role="Owner"><PostRoom /></Protected>} />
        <Route path="/room/me" element={<Protected role="Owner"><MyRooms /></Protected>} />
        <Route path="/inquiry/received" element={<Protected role="Owner"><ReceivedInquiries /></Protected>} />
        <Route path="/inquiry/me" element={<Protected role="Tenant"><MyInquiries /></Protected>} />
        <Route path="/room/:id" element={<RoomDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
    <Toaster position="top-right" />
  </>
);

export default App;