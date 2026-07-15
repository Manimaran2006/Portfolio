import Navbar from "../components/Navbar";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-section">
        <div className="container">

          <div className="section-header">
            <h2>About Me</h2>
            <h4>Get to know the person behind the code</h4>
          </div>

          <div className="card">
            <h1>MY JOURNEY</h1>

            <p>
              I'm a pre-final year <strong>B.Tech IT</strong> student at
              <strong> Sri Krishna College of Engineering and Technology</strong>, passionate about full-stack web development.
              My journey began with curiosity about how websites work and has evolved into a deep love
              for creating meaningful digital experiences.
            </p>
            
            <p>
              Throughout my studies, I've developed a strong foundation in <strong>Java</strong>, <strong>SQL</strong>, and 
              <strong>frontend technologies</strong>. I am currently learning <strong>backend technologies</strong> to strengthen my 
              full-stack development skills and am always eager to explore new frameworks and best practices. 
              I believe in writing clean, maintainable code and building user-centered solutions.
            </p>

            <p>
              To deepen my programming knowledge, I successfully completed <strong>INFOSYS</strong> certifications in 
              <strong>" Java Foundation"</strong> and 
              <strong>" Data Structures and Algorithms in Java"</strong>.
            </p>
          </div>

          <div class="stats-grid">
          <div class="stat-box">
            8.00
            <span>GPA</span>
          </div>
          <a href="project.html" class="no-underline"><div class="stat-box">
            5+
            <span>Projects</span>
          </div></a>
          <a href="intern.html" class="no-underline"> <div class="stat-box">
            30+
            <span>Certifications</span>
          </div></a>
        </div>

        </div>
      </section>
    </>
  );
}

export default About;