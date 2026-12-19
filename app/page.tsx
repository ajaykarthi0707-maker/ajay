export default function Home() {
  return (
    <div className="wrap">

      {/* HEADER */}
      <header>
        <a className="logo" href="#top">Ajay K</a>

        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#languages">Languages</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">

        {/* HERO SECTION */}
        <section className="hero">
          <h1>
            Hi, I'm Ajay. I build <span>software</span> that works.
          </h1>

          <p>
            Second-year B.Tech Computer Science and Engineering student at
            SRM Institute of Science and Technology, Ramapuram. I enjoy
            turning problems into clean, working code.
          </p>

          <div className="btns">
            <a className="btn primary" href="#projects">
              View projects
            </a>

            <a className="btn ghost" href="#contact">
              Contact me
            </a>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about">
          <h2>About Me</h2>

          <div className="about">
            <div>
              <p>
                I'm a computer science student who learns best by building.
                My coursework gives me the fundamentals, and my own projects
                let me put them to use.
              </p>

              <p>
                I'm looking for internships and hands-on projects where I can
                contribute, learn from experienced engineers and grow as a developer.
              </p>
            </div>

            <aside className="facts">
              <h3>Education</h3>

              <dl>
                <div>
                  <dt>Degree</dt>
                  <dd>B.Tech, Computer Science and Engineering</dd>
                </div>

                <div>
                  <dt>University</dt>
                  <dd>SRM Institute of Science and Technology, Ramapuram</dd>
                </div>

                <div>
                  <dt>Current Year</dt>
                  <dd>Second Year</dd>
                </div>

                <div>
                  <dt>Location</dt>
                  <dd>Chennai, Tamil Nadu</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* LANGUAGES SECTION */}
        <section id="languages">
          <h2>Languages Known</h2>

          <div className="languages">
            <p>English</p>
            <p>Tamil</p>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills">
          <h2>Skills</h2>

          <div className="skills">

            <div className="skill-group">
              <h3>Programming Languages</h3>
              <ul>
                <li>C</li>
                <li>Python</li>
                <li>Java</li>
                <li>SQL</li>
              </ul>
            </div>

            <div className="skill-group">
              <h3>Web Technologies</h3>
              <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
              </ul>
            </div>

            <div className="skill-group">
              <h3>Core Subjects</h3>
              <ul>
                <li>Data Structures</li>
                <li>Algorithms</li>
                <li>DBMS</li>
                <li>Operating Systems</li>
              </ul>
            </div>

          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects">
          <h2>Projects</h2>

          <div className="work">

            {/* WEB DEVELOPMENT */}
            <div className="work-group">

              <div className="work-head">
                <h3>
                  Web Development <span>3 projects</span>
                </h3>

                <p>
                  Responsive, interactive applications built for the browser.
                </p>
              </div>

              {/* PROJECT 1 */}
              <a className="project" href="#contact">
                <div
                  className="thumb t1"
                  role="img"
                  aria-label="Web application illustration"
                ></div>

                <div className="info">
                  <h3>Student Task Manager</h3>
                  <p>
                    A web app for tracking assignments and deadlines,
                    with reminders and a weekly view.
                  </p>
                  <span className="tags">
                    HTML, CSS, JavaScript
                  </span>
                </div>
              </a>

              {/* PROJECT 2 */}
              <a className="project" href="#contact">
                <div
                  className="thumb t4"
                  role="img"
                  aria-label="Bar chart illustration"
                ></div>

                <div className="info">
                  <h3>Algorithm Visualizer</h3>
                  <p>
                    Step-by-step animations of sorting and searching
                    algorithms to make them easier to learn.
                  </p>
                  <span className="tags">
                    JavaScript, Algorithms
                  </span>
                </div>
              </a>

              {/* PROJECT 3 */}
              <a className="project" href="#contact">
                <div
                  className="thumb t5"
                  role="img"
                  aria-label="Website illustration"
                ></div>

                <div className="info">
                  <h3>Personal Portfolio Website</h3>
                  <p>
                    A responsive portfolio site with light and dark
                    themes, built without frameworks.
                  </p>
                  <span className="tags">
                    HTML, CSS
                  </span>
                </div>
              </a>

            </div>

            {/* DATA AND DATABASE SYSTEMS */}
            <div className="work-group">

              <div className="work-head">
                <h3>
                  Data and Database Systems <span>3 projects</span>
                </h3>

                <p>
                  Schema design, data management and analysis.
                </p>
              </div>

              {/* PROJECT 4 */}
              <a className="project" href="#contact">
                <div
                  className="thumb t2"
                  role="img"
                  aria-label="Abstract circles illustration"
                ></div>

                <div className="info">
                  <h3>Library Management Database</h3>
                  <p>
                    A normalised database design for cataloguing,
                    issuing and returning books.
                  </p>
                  <span className="tags">
                    SQL, DBMS
                  </span>
                </div>
              </a>

              {/* PROJECT 5 */}
              <a className="project" href="#contact">
                <div
                  className="thumb t3"
                  role="img"
                  aria-label="Line chart illustration"
                ></div>

                <div className="info">
                  <h3>Exploratory Data Analysis</h3>
                  <p>
                    Cleaning, summarising and charting a public dataset
                    to surface trends.
                  </p>
                  <span className="tags">
                    Python, Pandas, Matplotlib
                  </span>
                </div>
              </a>

              {/* PROJECT 6 */}
              <a className="project" href="#contact">
                <div
                  className="thumb t6"
                  role="img"
                  aria-label="Data table illustration"
                ></div>

                <div className="info">
                  <h3>Student Result Management System</h3>
                  <p>
                    A records system for storing marks, calculating
                    grades and generating result reports.
                  </p>
                  <span className="tags">
                    Java, SQL
                  </span>
                </div>
              </a>

            </div>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact">
          <h2>Get in Touch</h2>

          <p>
            I'm open to internships, collaborations and learning
            opportunities. Send me a message and I'll get back to you.
          </p>

          <a
            className="mail"
            href="mailto:ajaykarthi7848@gmail.com"
          >
            ajaykarthi7848@gmail.com
          </a>

          <div className="links">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer>
        © 2026 Ajay K. B.Tech CSE, SRM Institute of Science and Technology,
        Ramapuram.
      </footer>

    </div>
  );
}