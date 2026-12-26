import { portfolioImage } from "@/lib/images";
import BlobImage from "./BlobImage";

export default function About() {
  return (
    <section id="about">
      <h2>About Me</h2>

      <div className="about">
        <div className="about-content">
          <p>
            I'm a computer science student who learns best by building.
            My coursework gives me the fundamentals, and my own projects
            let me put them to use.
          </p>

          <p>
            I'm looking for internships and hands-on projects where I can
            contribute, learn from experienced engineers and grow as a developer.
          </p>

          <BlobImage
            {...portfolioImage("about-workspace")}
            frame="about-media"
            sizes="(max-width: 760px) calc(100vw - 2.5rem), 576px"
          />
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
              <dd>
                SRM Institute of Science and Technology, Ramapuram
              </dd>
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
  );
}