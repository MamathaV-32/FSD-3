import { Container, Badge, Button } from 'react-bootstrap'

function Hero() {
  return (
    <section id="home" className="bg-white py-5">
      <Container className="py-5">
        <Badge pill bg="primary" className="hero-badge mb-3">
          Frontend Developer
        </Badge>
        <h1 className="display-5 fw-bold">Building modern websites with responsive design.</h1>
        <p className="lead text-secondary mt-3">
          I create polished user experiences using React, Vite, and Bootstrap so every page looks great on every screen.
        </p>
        <Button href="#projects" variant="primary" size="lg" className="mt-4">
          View Projects
        </Button>
      </Container>
    </section>
  )
}

export default Hero
