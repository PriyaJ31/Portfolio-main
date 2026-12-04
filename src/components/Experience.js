import { Container } from "react-bootstrap";
import { experiences } from "../assets/texts/Experience";
import { Timeline } from "./Timeline";

export const Experience = () => {
  const items = experiences.map((job) => ({
    ...job,
    subtitle: job.company,
    date: job.duration,
  }));

  return (
    <section className="experience" id="experience">
      <Container>
        <div className="experience-bx">
          <h2>Experience</h2>
          <p className="experience-intro">About 3 years of backend and full-stack development in fintech and enterprise environments.</p>
          <Timeline items={items} />
        </div>
      </Container>
    </section>
  );
};
