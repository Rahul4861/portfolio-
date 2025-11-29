import "./Projects.css";

const projectData = [
  { id: 1, name: "Portfolio Website", img: "./assests/r.jpg" },
  { id: 2, name: "E-commerce Website", img: "./assests/r2.jpg" },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section py-5">
      <div className="container">
      

        {/* LEFT SIDE ALIGN */}
        <div className="row justify-content-start mt-5">
          {projectData.map((project) => (
            <div className="col-md-4 col-sm-6 mb-4" key={project.id}>
              <div className="card project-card shadow-lg">

                <img
                  src={project.img}
                  alt={project.name}
                  className="project-img"
                />

                <div className="card-body text-center">
                  <h4 className="card-title fw-bold">{project.name}</h4>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
