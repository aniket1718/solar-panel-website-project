import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Footer() {
  return (
    <footer 
      style={{ 
        backgroundColor: "#0a192f", // Deep Navy/Midnight Blue
        color: "#ffffff", 
        padding: "60px 0 20px 0",
        borderTop: "4px solid #28a745", // Solar Green accent line
      }}
    >
      <Container>
        <Row className="gy-4">
          <Col md={6}>
            <h5 style={{ 
              fontSize: "1.5rem", 
              fontWeight: "bold", 
              color: "#28a745", // Green highlights
              marginBottom: "20px" 
            }}>
              Solar<span style={{ color: "#fff" }}>Pro</span>
            </h5>
            <p style={{ color: "#a8b2d1", maxWidth: "400px", lineHeight: "1.6" }}>
              Leading the transition to sustainable energy. We provide high-efficiency 
              solar solutions designed to power your home and protect the planet.
            </p>
          </Col>

          <Col md={3}>
            <h6 style={{ marginBottom: "20px", fontWeight: "bold", textTransform: "uppercase", fontSize: "0.9rem", letterSpacing: "1px" }}>
              Quick Links
            </h6>
            <ul className="list-unstyled">
              {["Home", "Services", "About", "Contact"].map((link) => (
                <li key={link} style={{ marginBottom: "10px" }}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    style={{ 
                      color: "#a8b2d1", 
                      textDecoration: "none",
                      transition: "color 0.3s ease" 
                    }}
                    onMouseOver={(e) => e.target.style.color = "#28a745"}
                    onMouseOut={(e) => e.target.style.color = "#a8b2d1"}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          <Col md={3}>
            <h6 style={{ marginBottom: "20px", fontWeight: "bold", textTransform: "uppercase", fontSize: "0.9rem", letterSpacing: "1px" }}>
              Contact Us
            </h6>
            <p style={{ color: "#a8b2d1", marginBottom: "8px" }}>
              <i className="bi bi-envelope-fill me-2"></i> info@solarpro.com
            </p>
            <p style={{ color: "#a8b2d1" }}>
              <i className="bi bi-telephone-fill me-2"></i> +91 12345 67890
            </p>
          </Col>
        </Row>

        <hr style={{ backgroundColor: "#233554", margin: "40px 0 20px 0", opacity: "0.2" }} />
        
        <Row align="center">
          <Col>
            <p style={{ color: "#8892b0", fontSize: "0.85rem" }}>
              &copy; {new Date().getFullYear()} SolarPro. Built with ☀️ for a better future.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}