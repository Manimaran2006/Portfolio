import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import hero from "../images/hero.jpeg";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="hero-section">
        <div className="hero-container">

          {/* LEFT CONTENT */}
          <div className="hero-left">
            <h1>
              Hi, I'm <span className="gradient-text">Manimaran</span>
            </h1>

            <p className="subtitle">
              Pre final Year Student & Aspiring Full Stack Developer
            </p>

            <p className="description">
              Passionate about building scalable web applications using modern
              technologies.
            </p>

            <div className="hero-buttons">
              <button
                className="btn primary"
                onClick={() => navigate("/projects")}
              >
                View My Work ➜
              </button>

              <button
                className="btn outline"
                onClick={() => navigate("/contacts")}
              >
                Get In Touch ✉️
              </button>
            </div>

            <div class="hero-socials">
              <div class="social-links">
                <a href="https://github.com/Manimaran2006" target="_blank">
                  <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" width="24" />
                </a>
                <a href="https://www.linkedin.com/in/manimaran07" target="_blank">
                  <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" width="24" />
                </a>
                <a href="https://www.instagram.com/maa_ran__07/" target="_blank">
                  <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" width="24" />
                </a>
              </div>
        </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hero-right">
            <img src={hero} alt="Profile" />
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;