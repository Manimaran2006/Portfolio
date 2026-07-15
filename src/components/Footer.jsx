import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h1>MANIMARAN P</h1>
        </div>

        <p className="footer-description">
          Full Stack Developer & AI Student
        </p>

        <div className="footer-social">
          <a href="https://github.com/">GitHub</a>
          <a href="https://linkedin.com/">LinkedIn</a>
          <a href="mailto:mail@gmail.com">Email</a>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Manimaran Portfolio</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;