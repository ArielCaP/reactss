import "./Projects.css";
import img1 from "../../assets/portfolio-1.jpg";
import img2 from "../../assets/portfolio-2.jpg";
import img3 from "../../assets/portfolio-3.jpg";

const Projects = () => {
  return (
    <section className="project">
     <div className="project_content">
        <h2 className="project_title">Proyectos</h2>
        <div className="project_grid">
          <figure className="project_item">
            <img src={img1} alt="Proyecto 1" className="project_img" />
          </figure>
          <figure className="project_item">
            <img src={img2} alt="Proyecto 2" className="project_img" />
          </figure>
          <figure className="project_item">
            <img src={img3} alt="Proyecto 3" className="project_img" />
          </figure>
        </div>
        
      </div>
    </section>
  );
};

export default Projects;
