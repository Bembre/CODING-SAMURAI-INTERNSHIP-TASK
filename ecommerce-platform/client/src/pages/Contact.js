import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaHeadset } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email Us',
      details: ['support@example.com', 'sales@example.com'],
      color: 'primary'
    },
    {
      icon: FaPhone,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      color: 'success'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Visit Us',
      details: ['123 Commerce St', 'New York, NY 10001'],
      color: 'info'
    },
    {
      icon: FaClock,
      title: 'Business Hours',
      details: ['Mon-Fri: 9AM-6PM', 'Sat: 10AM-4PM'],
      color: 'warning'
    }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // In a real application, this would send to your backend
      // await axios.post('/api/contact', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      toast.success('Message sent successfully! We\'ll get back to you soon.');
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-5">
                <div className="success-icon mb-4">
                  <FaHeadset size={64} className="text-success" />
                </div>
                <h2 className="text-success mb-3">Message Sent Successfully!</h2>
                <p className="text-muted mb-4">
                  Thank you for contacting us. We've received your message and will get back to you 
                  within 24 hours. In the meantime, feel free to explore our products or check out 
                  our FAQ section.
                </p>
                <div className="d-grid gap-2">
                  <Button variant="primary" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </Button>
                  <Button variant="outline-secondary" onClick={() => window.location.href = '/'}>
                    Back to Home
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      {/* Hero Section */}
      <Row className="mb-5">
        <Col className="text-center">
          <h1 className="display-4 fw-bold mb-4">Get in Touch</h1>
          <p className="lead text-muted">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </Col>
      </Row>

      <Row>
        <Col lg={8} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header>
              <h4 className="mb-0">Send us a Message</h4>
            </Card.Header>
            <Card.Body className="p-4">
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        isInvalid={!!errors.name}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.name}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        isInvalid={!!errors.email}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What is this about?"
                    isInvalid={!!errors.subject}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.subject}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us more about your inquiry..."
                    isInvalid={!!errors.message}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  size="lg"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* Contact Information */}
          <div className="mb-4">
            <h4 className="mb-3">Contact Information</h4>
            {contactInfo.map((info, index) => (
              <Card key={index} className="mb-3 border-0 shadow-sm">
                <Card.Body className="p-3">
                  <div className="d-flex align-items-center">
                    <div className={`bg-${info.color} text-white rounded-circle p-2 me-3`}>
                      <info.icon size={20} />
                    </div>
                    <div>
                      <h6 className="mb-1">{info.title}</h6>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-muted mb-0 small">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <Card className="border-0 shadow-sm">
            <Card.Header>
              <h5 className="mb-0">Frequently Asked Questions</h5>
            </Card.Header>
            <Card.Body>
              <div className="faq-item mb-3">
                <h6 className="mb-1">How can I track my order?</h6>
                <p className="text-muted small mb-0">
                  You can track your order through your account dashboard or using the tracking number 
                  provided in your order confirmation email.
                </p>
              </div>
              <div className="faq-item mb-3">
                <h6 className="mb-1">What is your return policy?</h6>
                <p className="text-muted small mb-0">
                  We offer a 30-day return policy for most items. Please check our returns page for 
                  specific details and conditions.
                </p>
              </div>
              <div className="faq-item">
                <h6 className="mb-1">Do you ship internationally?</h6>
                <p className="text-muted small mb-0">
                  Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Map Section */}
      <Row className="mt-5">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Header>
              <h5 className="mb-0">Find Us</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="map-container" style={{ height: '400px', backgroundColor: '#f8f9fa' }}>
                <div className="d-flex align-items-center justify-content-center h-100">
                  <div className="text-center">
                    <FaMapMarkerAlt size={48} className="text-muted mb-3" />
                    <h5 className="text-muted">Interactive Map</h5>
                    <p className="text-muted">
                      Map integration would be implemented here in a production environment.
                    </p>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Additional Contact Methods */}
      <Row className="mt-5">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h4 className="text-center mb-4">Other Ways to Reach Us</h4>
              <Row>
                <Col md={4} className="text-center mb-3">
                  <div className="contact-method">
                    <FaHeadset size={32} className="text-primary mb-2" />
                    <h6>Live Chat</h6>
                    <p className="text-muted small">
                      Available 24/7 for instant support
                    </p>
                    <Button variant="outline-primary" size="sm">
                      Start Chat
                    </Button>
                  </div>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="contact-method">
                    <FaEnvelope size={32} className="text-primary mb-2" />
                    <h6>Email Support</h6>
                    <p className="text-muted small">
                      Get detailed responses within 24 hours
                    </p>
                    <Button variant="outline-primary" size="sm">
                      Send Email
                    </Button>
                  </div>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <div className="contact-method">
                    <FaPhone size={32} className="text-primary mb-2" />
                    <h6>Phone Support</h6>
                    <p className="text-muted small">
                      Call us during business hours
                    </p>
                    <Button variant="outline-primary" size="sm">
                      Call Now
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact; 