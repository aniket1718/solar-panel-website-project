import React from "react";
import { Navbar, Container, Nav, NavDropdown, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";

export default function NavBar() {
  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      style={{ backgroundColor: "#07851c" }} 
      variant="dark"
      fixed="top"
      className="shadow-sm"
    >
      <Container>
        <Navbar.Brand as={NavHashLink} smooth to="/#home-section" className="fw-bold text-light">
          SolarPro
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="responsive-navbar-nav" />

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={NavHashLink} smooth to="/#home-section" className="mx-2 text-light">Home</Nav.Link>
            
            <NavDropdown title="Services" id="services-dropdown" className="mx-2">
              <NavDropdown.Item as={Link} to="/services">All Services</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={NavHashLink} smooth to="/services#residential">Residential</NavDropdown.Item>
              <NavDropdown.Item as={NavHashLink} smooth to="/services#commercial">Commercial</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/about" className="mx-2 text-light">About</Nav.Link>
            <Nav.Link as={NavHashLink} smooth to="/#faq-section" className="mx-2 text-light">FAQ</Nav.Link>
            <Nav.Link as={NavHashLink} smooth to="/#footer-section" className="mx-2 text-light">Contact</Nav.Link>

            {/* FIXED: Now directs to the new page instead of scrolling to footer */}
            <Button 
              as={Link} 
              to="/get-quote" 
              variant="success" 
              className="ms-2 text-white px-4 fw-bold shadow-sm"
              style={{ borderRadius: "50px" }}
            >
              Get a Quote
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}