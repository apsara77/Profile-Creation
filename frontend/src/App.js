import "./App.css";

function App() {
  return (
    <div className="container">

      {/* Header */}
      <header className="header">
        <h2 className="logo">Apsara Anilkumar</h2>
        <nav>
          <a href="#about">About</a> |
          <a href="#skills"> Skills</a> |
          <a href="#education"> Education</a> |
          <a href="#projects"> Projects</a> |
          <a href="#contact"> Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero">
        <h1>Apsara Anilkumar</h1>
        <p>Web Technology Graduate | Full Stack Enthusiast</p>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h1 className="red-title">About Me</h1>
        <div className="small-line-red"></div>

        <p className="light-text">
          A motivated and creative Web Technology graduate with strong interest
          in full-stack development, UI/UX design, and digital solutions.
          Seeking an opportunity to apply my technical skills, creativity,
          and problem-solving abilities in a growth-oriented organization.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h1 className="black-title">Technical Skills</h1>
        <div className="small-line-black"></div>

        <ul className="edu-list">
          <li><strong>Backend:</strong> Django, Python</li>
          <li><strong>Frontend:</strong> HTML, CSS, Basic JavaScript</li>
          <li><strong>Design:</strong> UI/UX Design, Web Designing</li>
          <li><strong>Creative Tools:</strong> Video Editing</li>
          <li><strong>Other:</strong> Basic Full Stack Knowledge</li>
        </ul>
      </section>

      {/* Education */}
      <section id="education" className="section">
        <h1 className="red-title">Education</h1>
        <div className="small-line-red"></div>

        <ul className="edu-list">
          <li>
            <strong>B.Voc – Web Technology (Computer Science)</strong><br />
            Calicut University - Vimala College, Thrissur (74%)
          </li>
          <br />
          <li>
            <strong>Higher Secondary – Commerce</strong><br />
            Model Girls Higher Secondary School, Thrissur (80%)
          </li>
          <br />
          <li>
            <strong>SSLC</strong><br />
            AKM HSS, Poochatty (82%)
          </li>
        </ul>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h1 className="black-title">Projects</h1>
        <div className="small-line-black"></div>

        <ul className="edu-list">
          <li>
            <strong>GYM Management System</strong><br />
            Web-based application for managing gym activities,
            user management, schedules and data handling.
          </li>
          <br />
          <li>
            <strong>Physical Education Department Website</strong><br />
            Designed and developed departmental website
            with frontend and backend functionalities.
          </li>
          <br />
          <li>
            <strong>Mini Web Project</strong><br />
            Focused on frontend and basic backend concepts.
          </li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h1 className="red-title">Contact</h1>
        <div className="small-line-red"></div>

        <p className="light-text">
          📞 +91 80896 40666 <br />
          📧 apsaraanilkumar7@gmail.com
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Apsara Anilkumar | Portfolio</p>
      </footer>

    </div>
  );
}

export default App;