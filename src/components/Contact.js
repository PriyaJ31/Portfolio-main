import { Envelope, Linkedin, Github, FileEarmarkPerson } from "react-bootstrap-icons";
import '../styles/Contact.css';
import 'animate.css';
import TrackVisibility from 'react-on-screen';

const email = "priyankajawalka@gmail.com";

const links = [
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/priyanka-jawalkar20/" },
  { label: "GitHub", icon: Github, href: "https://github.com/PriyaJ31" },
  { label: "Resume", icon: FileEarmarkPerson, href: `${process.env.PUBLIC_URL}/PriyankaJawalkar_Resume.pdf` },
];

export const Contact = () => {
  return (
    <section className="contact" id="connect">
      <TrackVisibility>
        {({ isVisible }) =>
          <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
            <h2>Let’s Connect</h2>
            <p className="contact-intro">Have a role or a project in mind? I’d love to hear from you.</p>
            <a className="contact-link contact-email" href={`mailto:${email}`}>
              <Envelope aria-hidden="true" />
              {email}
            </a>
            <div className="contact-links">
              {links.map(({ label, icon: Icon, href }) => (
                <a key={label} className="contact-link" href={href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        }
      </TrackVisibility>
    </section>
  )
}
