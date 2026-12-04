import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ArrowRightCircle } from 'react-bootstrap-icons';
import TrackVisibility from 'react-on-screen';

import "../styles/Banner.css";
import codergirl from "../assets/img/programmer.png";
import headerImg from "../assets/img/header-img.svg";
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
      {text.slice(0, length)}
      <span className="typing-cursor" />
      <span className="typing-rest">{text.slice(length)}</span>
    </span>
  );
};

export const Banner = () => {
  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                <span className="tagline">Welcome to my Portfolio</span>
                <h1 aria-label={greeting}><TypedText text={greeting} /></h1>
                  <p>{aboutText}</p>

              </div>}
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__zoomIn" : ""}>
                  <img className="banner-img" src={codergirl} alt="Header Img"/>
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
