import { Suspense } from "react";
import { portfolioImage } from "@/lib/images";
import About from "./components/About";
import BlobImage from "./components/BlobImage";
import SectionError from "./components/SectionError";
import SectionLoading from "./components/SectionLoading";
import Skills from "./components/Skills";

// Project cards are one column on phones, two (about 540px each) on desktop.
const THUMB_SIZES = "(max-width: 760px) calc(100vw - 2.5rem), 540px";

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

          {/* Photos are served from Azure Blob Storage (see lib/images.ts) */}
          <BlobImage
            {...portfolioImage("hero-ai")}
            frame="hero-media"
            sizes="(max-width: 1140px) calc(100vw - 2.5rem), 1100px"
            preload
          />
        </section>

        {/* ABOUT SECTION - IMPORTED COMPONENT */}
        <About />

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

          {/* Skills are read from PostgreSQL (see lib/portfolio.ts) */}
          <SectionError section="skills">
            <Suspense fallback={<SectionLoading />}>
              <Skills />
            </Suspense>
          </SectionError>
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

              <a className="project" href="#contact">
                <div className="thumb t1">
                  <BlobImage
                    {...portfolioImage("project-task-manager")}
                    sizes={THUMB_SIZES}
                  />
                </div>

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

              <a className="project" href="#contact">
                <div className="thumb t4">
                  <BlobImage
                    {...portfolioImage("project-algorithm-visualizer")}
                    sizes={THUMB_SIZES}
                  />
                </div>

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

              <a className="project" href="#contact">
                <div className="thumb t5">
                  <BlobImage
                    {...portfolioImage("project-portfolio-website")}
                    sizes={THUMB_SIZES}
                  />
                </div>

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

              <a className="project" href="#contact">
                <div className="thumb t2">
                  <BlobImage
                    {...portfolioImage("project-library-database")}
                    sizes={THUMB_SIZES}
                  />
                </div>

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

              <a className="project" href="#contact">
                <div className="thumb t3">
                  <BlobImage
                    {...portfolioImage("project-data-analysis")}
                    sizes={THUMB_SIZES}
                  />
                </div>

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

              <a className="project" href="#contact">
                <div className="thumb t6">
                  <BlobImage
                    {...portfolioImage("project-result-management")}
                    sizes={THUMB_SIZES}
                  />
                </div>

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