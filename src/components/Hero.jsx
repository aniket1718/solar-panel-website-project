import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";

// Importing your local assets
import hero1 from "../assets/ok7.jpg";
import hero2 from "../assets/ok8.jpg";
import hero3 from "../assets/ok9.jpg";

const images = [hero1, hero2, hero3];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      id="home-section"
      style={{
        height: "100vh",
        width: "100vw",
        position: "relative",
        overflow: "hidden",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${images[currentImage]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        paddingRight: "8%",
        textAlign: "right",
        color: "#fff",
        transition: "background-image 1.2s ease-in-out",
      }}
    >
      <Container style={{ zIndex: 2 }}>
        <Row className="justify-content-end align-items-center">
          <Col lg={7}>
            <h1 style={{ 
              fontSize: "calc(2.5rem + 1.5vw)", 
              fontWeight: "800", 
              textShadow: "2px 4px 10px rgba(0,0,0,0.5)",
              lineHeight: "1.1",
              marginBottom: "20px"
            }}>
              Smart Energy for a <br /> 
              <span style={{ color: "#28a745" }}>Brighter Tomorrow</span>
            </h1>
            
            <p style={{ fontSize: "1.3rem", fontWeight: "300", marginBottom: "40px" }}>
              Harnessing the sun to power your home and <br /> 
              business with 99% reliability.
            </p>

            {/* --- PIE CHART / TRUST VISUALIZATION --- */}
            <div className="d-flex justify-content-end align-items-center gap-4">
              <div style={{ textAlign: "right" }}>
                <h5 style={{ margin: 0, fontWeight: "bold", color: "#28a745" }}>98.5% Success Rate</h5>
                <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>Based on 500+ Residential Installs</p>
              </div>
              
              {/* CSS Pie Chart Circle */}
              <div style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                background: "conic-gradient(#28a745 0% 98%, rgba(255,255,255,0.2) 98% 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 20px rgba(40, 167, 69, 0.4)",
                position: "relative"
              }}>
                <div style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(0,0,0,0.6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  fontSize: "1.2rem",
                  backdropFilter: "blur(5px)"
                }}>
                  98%
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* --- SCROLL ARROW --- */}
      <div 
        onClick={() => document.getElementById('partners-section')?.scrollIntoView({behavior: 'smooth'})}
        style={{
          position: "absolute",
          bottom: "120px",
          left: "50%",
          transform: "translateX(-50%)",
          cursor: "pointer",
          fontSize: "2rem",
          animation: "bounce 2s infinite",
          zIndex: 3
        }}
      >
        ↓
      </div>

      {/* --- FLOATING TRUST BAR --- */}
      <div 
        style={{
          position: "absolute",
          bottom: "0",
          left: "0",
          width: "100%",
          backgroundColor: "rgba(10, 25, 47, 0.9)", 
          backdropFilter: "blur(10px)",
          padding: "20px 0",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          zIndex: 4
        }}
      >
        <Container>
          <div className="d-flex justify-content-around text-center flex-wrap gap-2">
            <div>
              <h6 style={{ color: "#28a745", fontWeight: "bold", margin: 0 }}>PANEL WARRANTY</h6>
              <small style={{ color: "#fff", fontSize: "0.8rem" }}>25 Full Years</small>
            </div>
            <div style={{ borderLeft: "1px solid rgba(255,255,255,0.2)" }}></div>
            <div>
              <h6 style={{ color: "#28a745", fontWeight: "bold", margin: 0 }}>HAPPY CUSTOMERS</h6>
              <small style={{ color: "#fff", fontSize: "0.8rem" }}>5,000+ Active</small>
            </div>
            <div style={{ borderLeft: "1px solid rgba(255,255,255,0.2)" }}></div>
            <div>
              <h6 style={{ color: "#28a745", fontWeight: "bold", margin: 0 }}>MAINTENANCE</h6>
              <small style={{ color: "#fff", fontSize: "0.8rem" }}>24/7 Support</small>
            </div>
          </div>
        </Container>
      </div>

      <style>
        {`
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {transform: translateY(0) translateX(-50%);}
            40% {transform: translateY(-10px) translateX(-50%);}
            60% {transform: translateY(-5px) translateX(-50%);}
          }
        `}
      </style>
    </div>
  );
}