import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { FaStar, FaHeart, FaShoppingCart } from 'react-icons/fa';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get('/api/products/featured'),
          axios.get('/api/products/categories')
        ]);
        
        setFeaturedProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleAddToWishlist = async (productId) => {
    await addToWishlist(productId);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i <= rating ? 'text-warning' : 'text-muted'}
        />
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h1>Welcome to ShopHub</h1>
              <p>Discover amazing products at unbeatable prices. Shop with confidence and enjoy fast, secure delivery.</p>
              <div className="d-flex justify-content-center gap-3">
                <Button as={Link} to="/products" size="lg" variant="light">
                  Shop Now
                </Button>
                <Button as={Link} to="/register" size="lg" variant="outline-light">
                  Sign Up
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5">
        <Container>
          <Row className="mb-4">
            <Col>
              <h2 className="text-center mb-4">Featured Products</h2>
            </Col>
          </Row>
          <Row>
            {featuredProducts.map((product) => (
              <Col key={product._id} lg={3} md={4} sm={6} className="mb-4">
                <Card className="product-card h-100">
                  <div className="position-relative">
                    <Card.Img
                      variant="top"
                      src={product.mainImage || 'https://via.placeholder.com/300x200?text=Product'}
                      alt={product.name}
                    />
                    {product.originalPrice && product.originalPrice > product.price && (
                      <Badge bg="danger" className="position-absolute top-0 start-0 m-2">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </Badge>
                    )}
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="position-absolute top-0 end-0 m-2"
                      onClick={() => handleAddToWishlist(product._id)}
                    >
                      <FaHeart className={isInWishlist(product._id) ? 'text-danger' : ''} />
                    </Button>
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="text-truncate">{product.name}</Card.Title>
                    <div className="mb-2">
                      <span className="price">${product.price}</span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="original-price">${product.originalPrice}</span>
                      )}
                    </div>
                    <div className="rating mb-2">
                      {renderStars(product.rating || 0)}
                      <small className="text-muted ms-2">({product.numReviews || 0})</small>
                    </div>
                    <div className="mt-auto">
                      <Button
                        variant="primary"
                        size="sm"
                        className="w-100 mb-2"
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                      >
                        <FaShoppingCart className="me-2" />
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </Button>
                      <Button
                        as={Link}
                        to={`/products/${product._id}`}
                        variant="outline-secondary"
                        size="sm"
                        className="w-100"
                      >
                        View Details
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <Row className="mt-4">
            <Col className="text-center">
              <Button as={Link} to="/products" variant="outline-primary" size="lg">
                View All Products
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Categories */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="mb-4">
            <Col>
              <h2 className="text-center mb-4">Shop by Category</h2>
            </Col>
          </Row>
          <Row>
            {categories.slice(0, 6).map((category, index) => (
              <Col key={index} lg={4} md={6} className="mb-4">
                <Card as={Link} to={`/products?category=${category}`} className="text-decoration-none h-100">
                  <Card.Body className="text-center">
                    <h5 className="card-title">{category}</h5>
                    <p className="card-text text-muted">Explore our {category} collection</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Features */}
      <section className="py-5">
        <Container>
          <Row className="mb-4">
            <Col>
              <h2 className="text-center mb-4">Why Choose ShopHub?</h2>
            </Col>
          </Row>
          <Row>
            <Col md={3} className="text-center mb-4">
              <div className="mb-3">
                <FaShoppingCart size={40} className="text-primary" />
              </div>
              <h5>Fast Delivery</h5>
              <p className="text-muted">Get your orders delivered within 2-3 business days</p>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="mb-3">
                <FaHeart size={40} className="text-primary" />
              </div>
              <h5>Quality Products</h5>
              <p className="text-muted">We only sell high-quality products from trusted brands</p>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="mb-3">
                <FaStar size={40} className="text-primary" />
              </div>
              <h5>Secure Payments</h5>
              <p className="text-muted">Your payments are protected with industry-standard security</p>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="mb-3">
                <FaShoppingCart size={40} className="text-primary" />
              </div>
              <h5>Easy Returns</h5>
              <p className="text-muted">30-day return policy for your peace of mind</p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home; 