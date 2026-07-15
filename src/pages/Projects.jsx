import Navbar from "../components/Navbar";
import "./Projects.css";
import project1 from "../images/project1.jpg";
import project2 from "../images/project2.jpg";
import project3 from "../images/project3.png";

function Projects() {
  return (
    <>
      <Navbar />

      <section className="projects-section">
        <div className="container">

          <div className="section-header">
            <h2>Projects</h2>
            <p>
              A selection of my recent projects showcasing diverse skills
              and technologies.
            </p>
          </div>
          
          
          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card">
              <div
                className="project-image"
                style={{ backgroundImage: `url(${project1})` }}
              ></div>

              <div className="project-content">
                <h3>Smart E-commerce Platform</h3>
                <p>
                  Built a full-stack e-commerce platform enabling seamless product browsing, secure authentication, and efficient order management.
                </p>

                <div className="tech-tags">
                  <span>React.js</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                  <span>Express.js</span>
                </div>

                <div className="project-links">
                  <a href="#" target="_blank" rel="noreferrer">💻 Code</a>
                  <a href="#" target="_blank" rel="noreferrer">🚀 Live Demo</a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <div
                className="project-image"
                style={{ backgroundImage: `url(${project2})` }}
              ></div>

              <div className="project-content">
                <h3>Bank Customer Prediction</h3>
                <p>
                  Implemented a machine learning model to predict customer behavior and improve business decision-making using data-driven insights.
                </p>

                <div className="tech-tags">
                  <span>Python</span>
                  <span>Pandas</span>
                  <span>Scikit-learn</span>
                  <span>Matplotlib</span>
                </div>

                <div className="project-links">
                  <a href="#" target="_blank" rel="noreferrer">💻 Code</a>
                  <a href="#" target="_blank" rel="noreferrer">🚀 Live Demo</a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <div
                className="project-image"
                style={{ backgroundImage: `url(${project3})` }}
              ></div>

              <div className="project-content">
                <h3>Wardrobe Decoder</h3>
                <p>
                  Developed a React-based Wardrobe Decoder web app that suggests outfit combinations using personalized wardrobe analysis.
                </p>

                <div className="tech-tags">
                  <span>React.js</span>
                  <span>JavaScript</span>
                  <span>CSS3</span>
                  <span>React Router</span>
                </div>

                <div className="project-links">
                  <a href="#" target="_blank" rel="noreferrer">💻 Code</a>
                  <a href="#" target="_blank" rel="noreferrer">🚀 Live Demo</a>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="view-more">
          <button
            onClick={() =>
              window.open(
                "https://github.com/Manimaran2006",
                "_blank"
              )
            }
          >
            View All Projects on GitHub 🐙
          </button>
        </div>
      </section>
    </>
  );
}

export default Projects;