import { Container } from "react-bootstrap";
import { ArrowUp } from "react-bootstrap-icons";
import '../styles/Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <a className="footer-top" href="#home"><ArrowUp aria-hidden="true" /> Back to top</a>
        <p>© {new Date().getFullYear()} Priyanka Sunil Jawalkar</p>
      </Container>
    </footer>
  )
}
