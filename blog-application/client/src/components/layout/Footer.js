import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <h5 className="text-gradient mb-3">BlogHub</h5>
            <p className="text-muted">
              A modern blogging platform built with the MERN stack. Share your thoughts, 
              connect with others, and discover amazing content.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light text-decoration-none">
                <FaGithub size={20} />
              </a>
              <a href="#" className="text-light text-decoration-none">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-light text-decoration-none">
                <FaTwitter size={20} />
              </a>
            </div>
          </Col>
          
          <Col md={2} className="mb-4">
            <h6 className="mb-3">Platform</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/posts" className="text-muted text-decoration-none">Posts</Link>
              </li>
              <li className="mb-2">
                <Link to="/search" className="text-muted text-decoration-none">Search</Link>
              </li>
            </ul>
          </Col>
          
          <Col md={2} className="mb-4">
            <h6 className="mb-3">Categories</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/posts?category=Technology" className="text-muted text-decoration-none">Technology</Link>
              </li>
              <li className="mb-2">
                <Link to="/posts?category=Lifestyle" className="text-muted text-decoration-none">Lifestyle</Link>
              </li>
              <li className="mb-2">
                <Link to="/posts?category=Travel" className="text-muted text-decoration-none">Travel</Link>
              </li>
              <li className="mb-2">
                <Link to="/posts?category=Food" className="text-muted text-decoration-none">Food</Link>
              </li>
            </ul>
          </Col>
          
          <Col md={2} className="mb-4">
            <h6 className="mb-3">Account</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/login" className="text-muted text-decoration-none">Login</Link>
              </li>
              <li className="mb-2">
                <Link to="/register" className="text-muted text-decoration-none">Sign Up</Link>
              </li>
              <li className="mb-2">
                <Link to="/dashboard" className="text-muted text-decoration-none">Dashboard</Link>
              </li>
            </ul>
          </Col>
          
          <Col md={2} className="mb-4">
            <h6 className="mb-3">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">Help Center</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">Contact Us</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">Privacy Policy</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-muted text-decoration-none">Terms of Service</a>
              </li>
            </ul>
          </Col>
        </Row>
        
        <hr className="my-4" />
        
        <Row className="align-items-center">
          <Col md={6}>
            <p className="mb-0 text-muted">
              © {currentYear} BlogHub. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="mb-0 text-muted">
              Made with <FaHeart className="text-danger" /> for Coding Samurai Internship
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer; 