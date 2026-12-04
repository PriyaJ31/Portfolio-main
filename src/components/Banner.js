import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import TrackVisibility from 'react-on-screen';

import "../styles/Banner.css";
import "../styles/Effects.css";
import { MagicCharacter } from "./effects/MagicCharacter";
import { Petals } from "./effects/Petals";
import codergirl from "../assets/img/programmer.png";
import { aboutText } from "../assets/texts/About";
import 'animate.css';

const greeting = "Hi! I'm Priyanka!";

// Types the text out one letter at a time. The letters not yet typed are kept
// hidden in place, so the layout doesn't shift while typing.
const TypedText = ({ text }) => {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= text.length) return;
    const timer = setTimeout(() => setLength(length + 1), length === 0 ? 1000 : 100);
    return () => clearTimeout(timer);
  }, [length, text]);

  return (
    <span aria-hidden="true">
      <span className="shimmer">{text.slice(0, length)}</span>
      <span className="typing-cursor" />
      <span className="typing-rest">{text.slice(length)}</span>
    </span>
  );
};

export const Banner = () => {
  return (
    <section className="banner" id="home">
      <Petals />
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                <span className="tagline">Welcome to my Portfolio</span>
                <h1 aria-label={greeting}><TypedText text={greeting} /></h1>
                <p className="hero-role">Software Engineer</p>
                <p>{aboutText}</p>
                <div className="hero-actions">
                  <a className="hero-btn primary" href="#projects">View Projects</a>
                  <a className="hero-btn" href={`${process.env.PUBLIC_URL}/PriyankaJawalkar_Resume.pdf`} target="_blank" rel="noopener noreferrer">Resume</a>
                </div>

              </div>}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__zoomIn" : ""}>
                  <MagicCharacter src={codergirl} alt="Illustration of a developer working on a laptop" />
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
