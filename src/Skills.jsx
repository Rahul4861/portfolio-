import List from "./Lists";
import DataSkills from "./DataSkills";


const Skills = () => {
  return (
    <section id="skills" className="skills-section py-5">
      <div className="container mt-5">
      
        <div className="row">
          {DataSkills.map((val) => (
            <div className="col-md-3 col-sm-6 mb-3" key={val.id}>
              <List
                skill={val.skill}
                level={val.level}
                img={val.img}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
