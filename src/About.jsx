import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Side Image */}
          <div className="col-md-5 text-center mt-5">
            <img 
              src="./assests/r2.jpg" 
              alt="profile" 
              className="about-img img-fluid rounded"
            />
          </div>

          {/* Right Side Content */}
          <div className="col-md-7">
            <h2 className="about-title">About Me</h2>
            <h4 className="about-subtitle">Frontend Developer | UI Designer</h4>

            <p className="about-text">
              Hi, I’m <strong>Rahul Lokhande</strong>, a passionate frontend developer 
              focused on building clean, user-friendly, and visually appealing websites.
              I enjoy turning complex problems into simple, beautiful designs.
            </p>

            <p className="about-text">
              I specialize in React JS, JavaScript, Bootstrap, UI/UX practices, 
              and responsive web design. My goal is to create digital experiences 
              that help businesses grow and stand out online.
            </p>

        

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
