import { Container } from "react-bootstrap";
import { experiences } from "../assets/texts/Experience";
import '../styles/Experience.css';

export const Experience = () => {
  return (
    <section className="experience" id="experience">
      <Container>
        <div className="experience-bx">
          <h2>Experience</h2>
          <p className="experience-intro">About 3 years of backend and full-stack development in fintech and enterprise environments.</p>
          <ol className="timeline">
            {experiences.map((job) => (
              <li key={job.company} className="timeline-item">
                <div className="experience-card">
                  <div className="experience-logo" style={{ background: job.logoBackground }}>
                    {job.logo
                      ? <img src={job.logo} alt={`${job.company} logo`} />
                      : <span aria-hidden="true">{job.company}</span>}
                  </div>
                  <div className="experience-info">
                    <h5>{job.title}</h5>
                    <p className="experience-company">{job.company}</p>
                  </div>
                  <span className="experience-duration">{job.duration}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};
