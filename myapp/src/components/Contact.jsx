import { Container, Row, Col, Form, Button } from 'react-bootstrap'

function Contact() {
  return (
    <section id="contact" className="bg-white py-5">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="mb-4 text-center">
              <h2 className="fw-bold">Get in Touch</h2>
              <p className="text-secondary">
                Send a message to discuss your next project, collaboration, or just to say hello.
              </p>
            </div>
            <Form>
              <Form.Group className="mb-3" controlId="contactName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Your name" />
              </Form.Group>
              <Form.Group className="mb-3" controlId="contactEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="example@domain.com" />
              </Form.Group>
              <Form.Group className="mb-3" controlId="contactMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Tell me about your project..." />
              </Form.Group>
              <Button variant="primary" type="submit">
                Send Message
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact
