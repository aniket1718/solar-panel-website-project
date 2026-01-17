import React from "react";
import { Accordion, Container } from "react-bootstrap";

export default function FAQ() {
  return (
    <div 
      id="faq-section"
      style={{ 
        // --- LAYOUT SETTINGS ---
        minHeight: "100vh",      // Makes the section at least the full height of the screen
        display: "flex",         // Uses Flexbox to center content
        flexDirection: "column", 
        justifyContent: "center", // Centers the FAQ vertically
        paddingTop: "100px",     // Adds distance from the Hero component above
        paddingBottom: "100px",  // Adds space at the bottom before the next section
        backgroundColor: "#f8f9fa" // Optional: light gray background to distinguish from Hero
      }}
    >
      <Container>
        <h2 className="text-center mb-5" style={{ fontSize: "2.5rem", fontWeight: "bold" }}>
          Frequently Asked Questions
        </h2>
        
        {/* Max-width on Accordion keeps it from looking too wide on large screens */}
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <Accordion defaultActiveKey="0" flush>
            <Accordion.Item eventKey="0" className="mb-3 shadow-sm">
              <Accordion.Header>What is a solar panel?</Accordion.Header>
              <Accordion.Body>
                Solar panels convert sunlight into electricity using photovoltaic cells. 
                This process, known as the photoelectric effect, allows you to generate 
                clean, renewable energy directly for your home or business.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1" className="mb-3 shadow-sm">
              <Accordion.Header>How much does installation cost?</Accordion.Header>
              <Accordion.Body>
                Costs vary depending on the size of your roof, your energy needs, 
                and the type of panels selected. Most residential systems range from 
                $15,000 to $25,000 before federal tax credits. Contact us for a precise quote.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2" className="mb-3 shadow-sm">
              <Accordion.Header>Do you offer maintenance?</Accordion.Header>
              <Accordion.Body>
                Yes! We provide annual system checks, panel cleaning, and performance 
                monitoring to ensure your system operates at peak efficiency for 25+ years.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>
      </Container>
    </div>
  );
}