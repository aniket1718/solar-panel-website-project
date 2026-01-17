import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

export default function GetAQuote() {
  return (
    <div 
      style={{ 
        // --- CENTER ALIGNMENT LOGIC ---
        minHeight: "100vh", 
        width: "100vw", 
        display: "flex", 
        alignItems: "center",      // Vertically centers the form
        justifyContent: "center",   // Horizontally centers the form
        // ------------------------------
        backgroundColor: "#0a192f", // Deep Navy background
        padding: "80px 20px" 
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col lg={10} xl={9}>
            {/* The Form Card */}
            <div 
              style={{ 
                backgroundColor: "white", 
                borderRadius: "30px", 
                overflow: "hidden", 
                boxShadow: "0 25px 50px rgba(0,0,0,0.5)" 
              }}
            >
              <Row className="g-0">
                {/* Left Side: Benefit Info */}
                <Col lg={5} className="d-none d-lg-flex flex-column justify-content-center p-5 text-white" style={{ backgroundColor: "#28a745" }}>
                  <h2 className="fw-bold mb-4">Why Go Solar?</h2>
                  <p className="mb-4" style={{ fontSize: "1.1rem", opacity: 0.9 }}>
                    Join 5,000+ happy customers who have slashed their energy bills.
                  </p>
                  <ul className="list-unstyled">
                    <li className="mb-3">⭐ Save up to 90% on bills</li>
                    <li className="mb-3">⭐ 25-Year Panel Warranty</li>
                    <li className="mb-3">⭐ Zero-Down Financing</li>
                  </ul>
                </Col>

                {/* Right Side: Centered Form */}
                <Col lg={7} className="p-5">
                  <div className="text-center mb-4">
                    <h2 style={{ color: "#0a192f", fontWeight: "bold" }}>Request Your Quote</h2>
                    <p className="text-muted">Fill in the details below</p>
                  </div>

                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-bold">Full Name</Form.Label>
                      <Form.Control type="text" placeholder="John Doe" style={{ padding: "12px" }} />
                    </Form.Group>
                    
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold">Phone Number</Form.Label>
                          <Form.Control type="tel" placeholder="+91..." style={{ padding: "12px" }} />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold">Property Type</Form.Label>
                          <Form.Select style={{ padding: "12px" }}>
                            <option>Residential</option>
                            <option>Commercial</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label className="fw-bold">Monthly Bill Amount</Form.Label>
                      <Form.Control type="number" placeholder="₹ Avg Monthly Cost" style={{ padding: "12px" }} />
                    </Form.Group>

                    <Button 
                      variant="success" 
                      className="w-100 py-3 fw-bold" 
                      style={{ 
                        backgroundColor: "#28a745", 
                        border: "none", 
                        borderRadius: "10px",
                        fontSize: "1.1rem"
                      }}
                    >
                      CALCULATE SAVINGS
                    </Button>
                  </Form>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}