import { useState } from "react";
import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { publications, frontend_projects, backend_projects } from "../assets/texts/ProjectPublications";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import '../styles/Projects.css';

const ProjectCard = ({ project }) => {
  const Icon = project.icon;
  return (
    <div className="project-card">
      <div className="project-icon"><Icon aria-hidden="true" /></div>
      <h5>{project.title}</h5>
      {project.summary && <p className="project-summary">{project.summary}</p>}
      <p className="project-tech">
        {project.description.split("+").map((tech) => <span key={tech}>{tech.trim()}</span>)}
      </p>
      {project.link &&
        <a className="project-github" href={project.link} target="_blank" rel="noopener noreferrer">
          View on GitHub
        </a>}
    </div>
  );
};

// A sideways row of cards. On phones, dots underneath show the position.
const CardRow = ({ children, count }) => {
  const [active, setActive] = useState(0);

  const onScroll = (event) => {
    const row = event.currentTarget;
    const progress = row.scrollLeft / (row.scrollWidth - row.clientWidth);
    setActive(Math.round(progress * (count - 1)));
  };

  return (
    <>
      <div className="projects-scroll" onScroll={onScroll}>{children}</div>
      <div className="projects-dots" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className={index === active ? "active" : ""} />
        ))}
      </div>
    </>
  );
};

export const Projects = () => {
  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                <h2>Projects and Publications</h2>
                <p>A collection of projects I’ve built spanning frontend, backend, and full-stack development — crafted for smooth experiences and clean, scalable code.</p>
                <Tab.Container id="projects-tabs" defaultActiveKey="second">
                  <Nav variant="pills" className="nav-pills mb-4 justify-content-center align-items-center">
                    <Nav.Item>
                      <Nav.Link eventKey="second">Backend<span className="tab-extra">&nbsp;Projects</span></Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="first">Frontend<span className="tab-extra">&nbsp;Projects</span></Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">Publications</Nav.Link>
                    </Nav.Item>
                  </Nav>

                  <Tab.Content>
                    <Tab.Pane eventKey="first">
                      <CardRow count={frontend_projects.length}>
                        {frontend_projects.map((project) => (
                          <ProjectCard key={project.title} project={project} />
                        ))}
                      </CardRow>
                    </Tab.Pane>

                    <Tab.Pane eventKey="second">
                      <CardRow count={backend_projects.length}>
                        {backend_projects.map((project) => (
                          <ProjectCard key={project.title} project={project} />
                        ))}
                      </CardRow>
                    </Tab.Pane>

                    <Tab.Pane eventKey="third">
                      <CardRow count={publications.length}>
                        {publications.map((project, index) => (
                          <a
                            key={index}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card-link"
                          >
                            <div className="project-card">
                              <div className="project-icon"><project.icon aria-hidden="true" /></div>
                              <h5>{project.title}</h5>
                              <p className="project-summary">{project.summary}</p>
                              <p className="project-tech"><span>{project.Publisher}</span></p>
                              <span className="project-github publication-cta">Read paper</span>
                            </div>
                          </a>
                        ))}
                      </CardRow>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
