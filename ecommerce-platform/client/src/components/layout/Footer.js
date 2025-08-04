import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col lg={3} md={6} className="mb-4">
            <h5>ShopHub</h5>
            <p className="text-muted">
              Your one-stop destination for quality products. We provide the best shopping experience with secure payments and fast delivery.
            </p>
            <div className="social-links">
              <a href="#" className="me-3">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="me-3">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="me-3">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="me-3">
                <FaLinkedin size={20} />
              </a>
            </div>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/products">Products</Link>
              </li>
              <li className="mb-2">
                <Link to="/about">About Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact">Contact</Link>
              </li>
              <li className="mb-2">
                <Link to="/login">Login</Link>
              </li>
              <li className="mb-2">
                <Link to="/register">Register</Link>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <h5>Categories</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/products?category=electronics">Electronics</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=clothing">Clothing</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=books">Books</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=home">Home & Garden</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=sports">Sports</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=beauty">Beauty</Link>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <h5>Contact Info</h5>
            <div className="contact-info">
              <div className="d-flex align-items-center mb-3">
                <FaMapMarkerAlt className="me-3" />
                <span>123 Shopping Street, City, Country</span>
              </div>
              <div className="d-flex align-items-center mb-3">
                <FaPhone className="me-3" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="d-flex align-items-center mb-3">
                <FaEnvelope className="me-3" />
                <span>info@shophub.com</span>
              </div>
            </div>
          </Col>
        </Row>

        <div className="footer-bottom">
          <Row>
            <Col md={6}>
              <p className="mb-0">
                &copy; {new Date().getFullYear()} ShopHub. All rights reserved.
              </p>
            </Col>
            <Col md={6} className="text-md-end">
              <ul className="list-inline mb-0">
                <li className="list-inline-item">
                  <Link to="/privacy">Privacy Policy</Link>
                </li>
                <li className="list-inline-item">
                  <Link to="/terms">Terms of Service</Link>
                </li>
                <li className="list-inline-item">
                  <Link to="/shipping">Shipping Info</Link>
                </li>
                <li className="list-inline-item">
                  <Link to="/returns">Returns</Link>
                </li>
              </ul>
            </Col>
          </Row>
        </div>
      </Container>
    </footer>
  );
};

export default Footer; 