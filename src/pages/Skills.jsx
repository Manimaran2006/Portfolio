import Navbar from "../components/Navbar";
import "./Skills.css";
import html from "../images/html-icon.png";
import css from "../images/css-icon.png";
import js from "../images/js-icon.webp";
import react from "../images/react-icon.png";
import python from "../images/python-icon.jpeg";
import java from "../images/java-icon.svg";
import sql from "../images/sql-icon.png"; 
import github from "../images/github-icon.png";
import vscode from "../images/vscode-icon.jpeg";
import figma from "../images/figma-icon.webp";  

function Skills() {
  return (
    <>
      <Navbar />

      <section className="skills-section">
        <div className="container">

          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">
            A comprehensive overview of my technical expertise
          </p>

          {/* Frontend */}
          <h3 className="skill-category">🎨 Frontend Development</h3>

          <div className="skills-grid">

            <div className="skill-card">
              <img src={html} alt="HTML" />
              <h4>HTML</h4>
              <p>
                Skilled in creating professional web pages using structured
                headings, lists, and hyperlinks.
              </p>
            </div>

            <div className="skill-card">
              <img src={css} alt="CSS" />
              <h4>CSS</h4>
              <p>
                Capable of writing clean CSS to style professional and
                user-friendly web pages.
              </p>
            </div>

            <div className="skill-card">
              <img src={js} alt="JavaScript" />
              <h4>JavaScript</h4>
              <p>
                Capable of implementing interactivity using JavaScript.
              </p>
            </div>

            <div className="skill-card">
              <img src={react}     alt="React" />
              <h4>React</h4>
              <p>
                Capable of building component-based interfaces using React.js.
              </p>
            </div>

          </div>

          {/* Backend */}
          <h3 className="skill-category">🛠️ Backend Development</h3>

          <div className="skills-grid">

            <div className="skill-card">
              <img src={python} alt="Python" />
              <h4>Python</h4>
              <p>
                Capable of writing efficient Python code using data types,
                conditional statements, file handling, error handling, and
                connecting Python with SQL databases.
              </p>
            </div>

            <div className="skill-card">
              <img src={java} alt="Java" />
              <h4>Java</h4>
              <p>
                Skilled in the basics of Java programming, including syntax,
                data types, and control flow.
              </p>
            </div>

            <div className="skill-card">
              <img src={sql} alt="SQL" />
              <h4>SQL</h4>
              <p>
                Capable of writing SQL queries with proficiency in data types,
                constraints, and core operations including DDL, DML, DQL, TCL,
                and joins.
              </p>
            </div>

          </div>

          {/* Tools */}
      <h3 className="skill-category">⚙️ Tools</h3>

      <div className="skills-grid">

        <div className="skill-card">
          <img src={require("../images/github-icon.png")} alt="GitHub" />
          <h4>GitHub</h4>
          <p>
            Capable of creating and managing Git repositories,
            including handling code commits.
          </p>
        </div>

        <div className="skill-card">
          <img src={require("../images/vscode-icon.jpeg")} alt="VS Code" />
          <h4>VS Code</h4>
          <p>
            Capable of using Visual Studio Code efficiently for coding,
            debugging, and extension-based development.
          </p>
        </div>

        <div className="skill-card">
          <img src={require("../images/figma-icon.webp")} alt="Figma" />
          <h4>Figma</h4>
          <p>
            Capable of using Figma for UI design, wireframing,
            and interactive prototyping.
          </p>
        </div>

     </div>

        </div>
      </section>
    </>
  );
}

export default Skills;