import { Container } from "react-bootstrap";
import { Timeline } from "./Timeline";
import mitLogo from "../assets/img/mit-wpu_logo.png";
import syracuseLogo from "../assets/img/syracuse-logo.png";

const education = [
  {
    logo: syracuseLogo,
    title: "Master of Science in Computer Science",
    subtitle: "Syracuse University",
    note: "GPA: 3.6/4.0",
    date: "Graduated May 2025",
  },
  {
    logo: mitLogo,
    title: "Bachelor of Technology in Computer Science and Engineering",
    subtitle: "MIT World Peace University",
    note: "CGPA: 9.75/10",
    date: "Graduated June 2022",
  },
];

export const Education = () => {
  return (
    <section className="education" id="education">
      <Container>
        <div className="education-bx">
          <h2>Education</h2>
          <p>My academic journey helped me build a solid foundation in computer science and software engineering practices.</p>
          <Timeline items={education} />
        </div>
      </Container>
    </section>
  );
};
