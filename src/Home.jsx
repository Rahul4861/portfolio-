import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="home-section">

      <div className="container">
        <div className="row align-items-center home-row">

          {/* LEFT SIDE CONTENT */}
          <div className="col-md-6 col-12 home-content">
            <h3 className="hello">Hi, I'm</h3>
            <h1 className="name">Rahul Lokhande</h1>
            <h2 className="role">Frontend Developer & Web Designer</h2>

            <p className="description">
              I build modern, responsive and beautiful websites using
              React, JavaScript, HTML, CSS & Bootstrap.
            </p>

            <div className="home-buttons">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href="#contact" className="btn-outline">Hire Me</a>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="col-md-6 col-12 home-img">
            <img
              src="https://cdn-icons-png.flaticon.com/512/921/921356.png"
              alt="profile"
              className="profile-img"
            />
          </div>

        </div>
      </div>

    </section>
  );
};

export default Home;
