import "../styling/mainRole.css";
import { MdOutlineEventAvailable } from "react-icons/md";
import { HiClipboardList } from "react-icons/hi";
import { FaSearch } from "react-icons/fa";
const MainRole = () => {
  return (
    <div className="main-page">

      <nav className="navbar">
        <h2 className="logo">Raanjhana</h2>
        <ul className="nav-links">
          <li>Home</li>
          <li>Bookings</li>
          <li>Status</li>
          <li>Profile</li>
        </ul>
      </nav>


      <section className="hero">
        <div className="hero-content"></div>
      </section>


      <section className="actions">

        <div className="action-card">
            <MdOutlineEventAvailable size={40} color="#010244" />
          <h3>Make a Booking</h3>
          <button>Start</button>
        </div>

        <div className="action-card">
            <HiClipboardList size={40} color="#010244" />
          <h3>View a Booking</h3>
          <button>Open</button>
        </div>

        <div className="action-card">
          <FaSearch size={40} color="#010244" />
          <h3>Booking Status</h3>
          <button>Check</button>
        </div>

      </section>

    </div>
  );
};

export default MainRole;