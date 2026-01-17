import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

export default function About() {
  const team = [
    { name: "Rajesh Kumar", role: "Founder & CEO", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Priya Sharma", role: "Lead Engineer", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Arjun Singh", role: "Solar Consultant", img: "https://randomuser.me/api/portraits/men/46.jpg" },
  ];

  return (
    <div style={{ backgroundColor: "#0a192f", color: "white", minHeight: "100vh", width: "100vw", paddingTop: "100px" }}>
      <Container>
        {/* SECTION 1: OUR STORY */}
        <div style={{ backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "30px", padding: "50px", marginBottom: "80px", border: "1px solid rgba(255,255,255,0.1)" }}>
          <Row className="align-items-center">
            <Col lg={6}>
              <h6 style={{ color: "#28a745", fontWeight: "bold", textTransform: "uppercase" }}>Our Story</h6>
              <h1 style={{ fontSize: "3.5rem", fontWeight: "bold" }}>Powering a <span style={{ color: "#28a745" }}>Sustainable</span> Future</h1>
              <p style={{ color: "#a8b2d1", fontSize: "1.1rem", marginTop: "20px" }}>
                Founded a decade ago, SolarPro is committed to making clean energy accessible. We cut electricity bills and protect our planet through cutting-edge solar technology.
              </p>
              <div className="d-flex gap-4 mt-4">
                <div><h3 style={{ color: "#28a745", marginBottom: 0 }}>5,000+</h3><small>Projects Done</small></div>
                <div><h3 style={{ color: "#28a745", marginBottom: 0 }}>99%</h3><small>Happy Clients</small></div>
              </div>
            </Col>
            <Col lg={6} className="mt-4 mt-lg-0">
              <img 
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80" 
                alt="Solar Panels" 
                style={{ width: "100%", borderRadius: "20px", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}
              />
            </Col>
          </Row>
        </div>

        {/* SECTION 2: MEET THE TEAM */}
        <div className="text-center mb-5">
          <h2 style={{ fontWeight: "bold" }}>Meet Our <span style={{ color: "#28a745" }}>Pioneers</span></h2>
          <p style={{ color: "#a8b2d1" }}>Dedicated to a cleaner planet.</p>
        </div>
        <Row className="pb-5">
          {team.map((member, idx) => (
            <Col md={4} key={idx} className="mb-4">
              <Card style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "none", borderRadius: "20px", overflow: "hidden", textAlign: "center", padding: "30px" }}>
                <div style={{ width: "150px", height: "150px", margin: "0 auto 20px", borderRadius: "50%", overflow: "hidden", border: "5px solid #28a745" }}>
                  <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <h4 style={{ color: "white", fontWeight: "bold" }}>{member.name}</h4>
                <p style={{ color: "#28a745" }}>{member.role}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}