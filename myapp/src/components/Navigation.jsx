import { Container, Nav } from 'react-bootstrap'

function Navigation() {
  return (
    <Container as="nav" className="py-3">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
        <a href="#home" className="text-decoration-none fs-4 fw-bold text-dark">
          My Portfolio
        </a>
        <Nav className="d-flex flex-row gap-3">
          <Nav.Link href="#home" className="text-dark px-2">
            Home
          </Nav.Link>
          <Nav.Link href="#projects" className="text-dark px-2">
            Projects
          </Nav.Link>
          <Nav.Link href="#contact" className="text-dark px-2">
            Contact
          </Nav.Link>
        </Nav>
      </div>
    </Container>
  )
}

export default Navigation
