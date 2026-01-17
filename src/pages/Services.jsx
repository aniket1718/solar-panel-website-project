import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

export default function Services() {
  const services = [
    { 
      id: "residential", 
      title: "Residential Installation", 
      description: "Custom solar panel layouts designed to maximize your home's roof space and energy output.",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: "commercial", 
      title: "Commercial Installation", 
      description: "Large-scale solar grids for factories, offices, and warehouses to slash operational costs.",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80"
    },
    { 
      id: "maintenance", 
      title: "Maintenance & Repair", 
      description: "Professional cleaning and system health checks to keep your investment performing at 100%.",
      image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80" 
    },
  ];

  return (
    <section 
      id="services-section"
      style={{ 
        minHeight: "100vh",      // Forces full screen height
        width: "100vw",          // Forces full screen width
        padding: "100px 0",      // Spacing for Navbar
        backgroundColor: "#fff",
        overflowX: "hidden"      // Prevents side scrolling
      }}
    >
      {/* Container fluid makes it cover 100% width */}
      <Container fluid className="px-5"> 
        <div className="text-center mb-5">
          <h2 style={{ fontSize: "3rem", fontWeight: "bold", color: "#556B2F" }}>Our Services</h2>
          <p className="text-muted">Powering the world with clean, sustainable energy.</p>
        </div>

        <Row className="g-4"> {/* g-4 adds gap between columns */}
          {services.map((service) => (
            <Col xl={4} lg={6} md={12} key={service.id} id={service.id}>
              <Card 
                className="h-100 border-0 shadow-lg" 
                style={{ 
                  borderRadius: "20px", 
                  overflow: "hidden",
                  transition: "all 0.4s ease-in-out"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
                }}
              >
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <Card.Img 
                    variant="top" 
                    src={service.image} 
                    style={{ 
                      height: "350px", // Taller images for "Full Page" look
                      objectFit: "cover" 
                    }} 
                  />
                  <div style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "50%",
                    background: "linear-gradient(transparent, rgba(0,0,0,0.7))"
                  }}></div>
                </div>
                
                <Card.Body className="p-4" style={{ backgroundColor: "#fdfdfd" }}>
                  <Card.Title className="fw-bold h3" style={{ color: "#2d3436" }}>
                    {service.title}
                  </Card.Title>
                  <Card.Text style={{ color: "#636e72", fontSize: "1.1rem", lineHeight: "1.7" }}>
                    {service.description}
                  </Card.Text>
                  <button style={{
                    backgroundColor: "#556B2F",
                    color: "white",
                    border: "none",
                    padding: "10px 25px",
                    borderRadius: "50px",
                    fontWeight: "600",
                    marginTop: "15px"
                  }}>
                    Learn More
                  </button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}