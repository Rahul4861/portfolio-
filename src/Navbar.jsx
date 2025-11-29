import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="portfolio-navbar">
      <div className="container">

        <div className="row align-items-center">

          {/* Logo Section */}
          <div className="col-6 col-md-3">
            <h2 className="logo">Rahul.dev</h2>
          </div>

          {/* Menu Section */}
          <div className="col-6 col-md-9">
            <ul className="nav-menu d-flex justify-content-md-end justify-content-center gap-4">

              <li><NavLink to="/home">Home</NavLink></li>
              <li>
                <NavLink to="/About">About</NavLink>
              </li>
              <li>
                <NavLink to="/Skills">Skills</NavLink>
              </li>
              
                {/* <li>
                <NavLink to="/Projects">Projects</NavLink>
              </li> */}
            

              <li>
              <NavLink to="/Contact">Contact</NavLink>
              </li>

            </ul>
          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;
