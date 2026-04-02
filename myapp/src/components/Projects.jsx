import { Container, Row, Col, Card, Button } from 'react-bootstrap'

const projectData = [
  {
    title: 'Design System Library',
    description: 'A reusable component library built with React and Bootstrap for scalable UI patterns.',
    img: 'https://via.placeholder.com/640x360.png?text=Design+System',
  },
  {
    title: 'Marketing Landing Page',
    description: 'A fully responsive landing page with clear CTAs and smooth layout transitions.',
    img: 'https://via.placeholder.com/640x360.png?text=Landing+Page',
  },
  {
    title: 'Portfolio Showcase',
    description: 'A clean portfolio experience highlighting work samples, case studies, and contact details.',
    img: 'https://via.placeholder.com/640x360.png?text=Portfolio',
  },
]

function Projects() {
  return (
    <section id="projects" className="py-5">
      <Container>
        <div className="mb-5 text-center">
          <h2 className="fw-bold">Responsive Projects</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: '620px' }}>
            Each project card scales with the Bootstrap grid. On large screens there are three columns, on tablets two, and on mobile every card stacks vertically.
          </p>
        </div>

        <Row>
          {projectData.map((project) => (
            <Col key={project.title} lg={4} md={6} className="mb-4">
              <Card className="project-card h-100 shadow-sm border-0">
                <Card.Img variant="top" src={project.img} alt={project.title} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text className="text-secondary">{project.description}</Card.Text>
                  <Button href="#contact" variant="outline-primary" className="mt-auto align-self-start">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Projects
