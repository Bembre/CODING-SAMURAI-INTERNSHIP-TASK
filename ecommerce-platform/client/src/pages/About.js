import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { FaShieldAlt, FaTruck, FaHeadset, FaAward, FaUsers, FaGlobe } from 'react-icons/fa';

const About = () => {
  const teamMembers = [
    {
      name: 'John Smith',
      position: 'CEO & Founder',
      image: 'https://via.placeholder.com/150',
      bio: 'Passionate about creating innovative e-commerce solutions.'
    },
    {
      name: 'Sarah Johnson',
      position: 'Head of Operations',
      image: 'https://via.placeholder.com/150',
      bio: 'Expert in streamlining business processes and customer satisfaction.'
    },
    {
      name: 'Mike Chen',
      position: 'Lead Developer',
      image: 'https://via.placeholder.com/150',
      bio: 'Full-stack developer with 8+ years of experience in modern web technologies.'
    },
    {
      name: 'Emily Davis',
      position: 'Marketing Director',
      image: 'https://via.placeholder.com/150',
      bio: 'Creative marketer focused on building strong customer relationships.'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Happy Customers', icon: FaUsers },
    { number: '50K+', label: 'Products Sold', icon: FaAward },
    { number: '24/7', label: 'Customer Support', icon: FaHeadset },
    { number: '100+', label: 'Countries Served', icon: FaGlobe }
  ];

  return (
    <Container className="py-5">
      {/* Hero Section */}
      <Row className="mb-5">
        <Col className="text-center">
          <h1 className="display-4 fw-bold mb-4">About Our Company</h1>
          <p className="lead text-muted mb-4">
            We're passionate about providing the best online shopping experience for our customers.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Badge bg="primary" className="fs-6 px-3 py-2">Est. 2020</Badge>
            <Badge bg="success" className="fs-6 px-3 py-2">Trusted by 10K+ Customers</Badge>
            <Badge bg="info" className="fs-6 px-3 py-2">24/7 Support</Badge>
          </div>
        </Col>
      </Row>

      {/* Mission & Vision */}
      <Row className="mb-5">
        <Col md={6} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <h3 className="mb-3">Our Mission</h3>
              <p className="text-muted">
                To provide customers with a seamless, secure, and enjoyable online shopping experience 
                while offering high-quality products at competitive prices. We strive to build lasting 
                relationships with our customers through exceptional service and innovative solutions.
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-4">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <h3 className="mb-3">Our Vision</h3>
              <p className="text-muted">
                To become the leading e-commerce platform that customers trust and choose for all their 
                shopping needs. We envision a future where online shopping is not just convenient, but 
                also personalized, sustainable, and community-driven.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Stats Section */}
      <Row className="mb-5">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-5">
              <h3 className="text-center mb-4">Our Numbers</h3>
              <Row>
                {stats.map((stat, index) => (
                  <Col key={index} md={3} className="text-center mb-3">
                    <div className="stat-item">
                      <stat.icon size={48} className="text-primary mb-3" />
                      <h2 className="fw-bold text-primary">{stat.number}</h2>
                      <p className="text-muted mb-0">{stat.label}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Values Section */}
      <Row className="mb-5">
        <Col>
          <h3 className="text-center mb-4">Our Core Values</h3>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm text-center">
                <Card.Body className="p-4">
                  <FaShieldAlt size={48} className="text-primary mb-3" />
                  <h5>Trust & Security</h5>
                  <p className="text-muted">
                    We prioritize the security of our customers' data and transactions, 
                    ensuring a safe shopping environment.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm text-center">
                <Card.Body className="p-4">
                  <FaTruck size={48} className="text-primary mb-3" />
                  <h5>Reliability</h5>
                  <p className="text-muted">
                    Fast, reliable shipping and delivery services that our customers 
                    can depend on every time.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm text-center">
                <Card.Body className="p-4">
                  <FaHeadset size={48} className="text-primary mb-3" />
                  <h5>Customer First</h5>
                  <p className="text-muted">
                    Exceptional customer service is at the heart of everything we do, 
                    ensuring satisfaction at every touchpoint.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Team Section */}
      <Row className="mb-5">
        <Col>
          <h3 className="text-center mb-4">Meet Our Team</h3>
          <Row>
            {teamMembers.map((member, index) => (
              <Col key={index} md={3} className="mb-4">
                <Card className="h-100 border-0 shadow-sm text-center">
                  <Card.Body className="p-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="rounded-circle mb-3"
                      width="100"
                      height="100"
                      style={{ objectFit: 'cover' }}
                    />
                    <h5 className="mb-1">{member.name}</h5>
                    <p className="text-primary mb-2">{member.position}</p>
                    <p className="text-muted small">{member.bio}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* Story Section */}
      <Row className="mb-5">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-5">
              <h3 className="mb-4">Our Story</h3>
              <Row>
                <Col md={6}>
                  <p className="text-muted">
                    Founded in 2020, our company started with a simple mission: to make online shopping 
                    better for everyone. What began as a small team of passionate individuals has grown 
                    into a thriving community of customers, employees, and partners who share our vision.
                  </p>
                  <p className="text-muted">
                    Over the years, we've expanded our product offerings, improved our technology, and 
                    enhanced our customer service, but our core values remain the same. We believe in 
                    transparency, quality, and putting our customers first in everything we do.
                  </p>
                </Col>
                <Col md={6}>
                  <p className="text-muted">
                    Today, we're proud to serve customers across the globe, offering a wide range of 
                    products that meet their diverse needs. Our commitment to innovation and customer 
                    satisfaction drives us to continuously improve and evolve our platform.
                  </p>
                  <p className="text-muted">
                    As we look to the future, we're excited to continue growing and serving our 
                    community with the same dedication and passion that inspired us from the beginning.
                  </p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* CTA Section */}
      <Row>
        <Col className="text-center">
          <Card className="border-0 bg-primary text-white">
            <Card.Body className="p-5">
              <h3 className="mb-3">Join Our Community</h3>
              <p className="mb-4">
                Experience the difference that quality products and exceptional service can make. 
                Start shopping with us today!
              </p>
              <div className="d-flex justify-content-center gap-3">
                <a href="/products" className="btn btn-light btn-lg">
                  Shop Now
                </a>
                <a href="/contact" className="btn btn-outline-light btn-lg">
                  Contact Us
                </a>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default About; 