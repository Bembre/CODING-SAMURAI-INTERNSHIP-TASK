import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Spinner, Alert, Form, Tabs, Tab, Modal } from 'react-bootstrap';
import { FaHeart, FaShoppingCart, FaStar, FaShare, FaTruck, FaShieldAlt, FaUndo, FaEye } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart, isInCart, getCartItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: '',
    comment: ''
  });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      setError('Failed to load product details');
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (quantity > product.stock) {
      toast.error(`Only ${product.stock} items available in stock!`);
      return;
    }
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlistToggle = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist');
      return;
    }

    if (isInWishlist(product._id)) {
      await removeFromWishlist(product._id);
    } else {
      await addToWishlist(product._id);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to submit a review');
      return;
    }

    try {
      await axios.post(`/api/products/${id}/reviews`, reviewForm);
      toast.success('Review submitted successfully!');
      setShowReviewModal(false);
      setReviewForm({ rating: 5, title: '', comment: '' });
      fetchProduct(); // Refresh product to show new review
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit review';
      toast.error(message);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={i < rating ? 'text-warning' : 'text-muted'}
      />
    ));
  };

  const renderImageGallery = () => {
    const images = [product.mainImage, ...(product.images || [])];
    
    return (
      <div className="product-gallery">
        <div className="main-image-container mb-3">
          <img
            src={images[selectedImage]}
            alt={product.name}
            className="main-image"
          />
        </div>
        {images.length > 1 && (
          <div className="thumbnail-container">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} ${index + 1}`}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderReviews = () => {
    if (!product.reviews || product.reviews.length === 0) {
      return (
        <div className="text-center py-4">
          <p className="text-muted">No reviews yet. Be the first to review this product!</p>
          <Button variant="primary" onClick={() => setShowReviewModal(true)}>
            Write a Review
          </Button>
        </div>
      );
    }

    return (
      <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5>Customer Reviews ({product.reviews.length})</h5>
          <Button variant="outline-primary" onClick={() => setShowReviewModal(true)}>
            Write a Review
          </Button>
        </div>
        {product.reviews.map((review, index) => (
          <Card key={index} className="mb-3">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div>
                  <h6 className="mb-1">{review.user.firstName} {review.user.lastName}</h6>
                  <div className="d-flex align-items-center">
                    {renderStars(review.rating)}
                    <span className="ms-2 text-muted">({review.rating}/5)</span>
                  </div>
                </div>
                <small className="text-muted">
                  {new Date(review.createdAt).toLocaleDateString()}
                </small>
              </div>
              {review.title && <h6 className="mb-2">{review.title}</h6>}
              <p className="mb-0">{review.comment}</p>
            </Card.Body>
          </Card>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-3">Loading product details...</p>
        </div>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          {error || 'Product not found'}
        </Alert>
      </Container>
    );
  }

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const cartItem = getCartItem(product._id);
  const currentQuantity = cartItem ? cartItem.quantity : 0;

  return (
    <Container className="py-5">
      <Row>
        <Col lg={6}>
          {renderImageGallery()}
        </Col>
        <Col lg={6}>
          <div className="product-info">
            <div className="mb-3">
              <Badge bg="secondary" className="me-2">
                {product.category}
              </Badge>
              {product.brand && (
                <Badge bg="info" variant="outline">
                  {product.brand}
                </Badge>
              )}
              {product.isFeatured && (
                <Badge bg="warning" className="ms-2">
                  Featured
                </Badge>
              )}
            </div>

            <h1 className="product-title mb-3">{product.name}</h1>

            <div className="rating-container mb-3">
              <div className="d-flex align-items-center">
                {renderStars(product.rating || 0)}
                <span className="ms-2">({product.numReviews || 0} reviews)</span>
              </div>
            </div>

            <div className="price-container mb-3">
              <span className="current-price display-6">{formatPrice(product.price)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="original-price ms-2">{formatPrice(product.originalPrice)}</span>
                  <Badge bg="danger" className="ms-2">-{discountPercentage}%</Badge>
                </>
              )}
            </div>

            <div className="stock-info mb-3">
              {product.stock > 0 ? (
                <span className="text-success">
                  <strong>In Stock</strong> ({product.stock} available)
                </span>
              ) : (
                <span className="text-danger">
                  <strong>Out of Stock</strong>
                </span>
              )}
            </div>

            <div className="product-description mb-4">
              <p>{product.description}</p>
            </div>

            {product.stock > 0 && (
              <div className="quantity-selector mb-4">
                <label className="form-label">Quantity:</label>
                <div className="d-flex align-items-center">
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                  >
                    -
                  </Button>
                  <span className="mx-3">{quantity}</span>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </Button>
                </div>
              </div>
            )}

            <div className="action-buttons mb-4">
              <Row>
                <Col md={6} className="mb-2">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-100"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || (cartItem && currentQuantity >= product.stock)}
                  >
                    <FaShoppingCart className="me-2" />
                    {cartItem ? `In Cart (${currentQuantity})` : 'Add to Cart'}
                  </Button>
                </Col>
                <Col md={6} className="mb-2">
                  <Button
                    variant="outline-danger"
                    size="lg"
                    className="w-100"
                    onClick={handleWishlistToggle}
                  >
                    <FaHeart className={isInWishlist(product._id) ? 'text-danger' : ''} />
                    {isInWishlist(product._id) ? 'In Wishlist' : 'Add to Wishlist'}
                  </Button>
                </Col>
              </Row>
            </div>

            <div className="product-features mb-4">
              <Row>
                <Col md={4} className="text-center mb-3">
                  <FaTruck className="text-primary mb-2" size={24} />
                  <p className="small mb-0">Free Shipping</p>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <FaShieldAlt className="text-primary mb-2" size={24} />
                  <p className="small mb-0">Secure Payment</p>
                </Col>
                <Col md={4} className="text-center mb-3">
                  <FaUndo className="text-primary mb-2" size={24} />
                  <p className="small mb-0">Easy Returns</p>
                </Col>
              </Row>
            </div>

            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="specifications mb-4">
                <h6>Specifications:</h6>
                <ul className="list-unstyled">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <li key={key} className="mb-1">
                      <strong>{key}:</strong> {value}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.tags && product.tags.length > 0 && (
              <div className="tags mb-4">
                <h6>Tags:</h6>
                {product.tags.map(tag => (
                  <Badge key={tag} bg="light" text="dark" className="me-1">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </Col>
      </Row>

      {/* Product Details Tabs */}
      <Row className="mt-5">
        <Col>
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k)}
            className="product-tabs"
          >
            <Tab eventKey="description" title="Description">
              <Card>
                <Card.Body>
                  <div dangerouslySetInnerHTML={{ __html: product.description }} />
                </Card.Body>
              </Card>
            </Tab>
            <Tab eventKey="reviews" title="Reviews">
              <Card>
                <Card.Body>
                  {renderReviews()}
                </Card.Body>
              </Card>
            </Tab>
            <Tab eventKey="specifications" title="Specifications">
              <Card>
                <Card.Body>
                  {product.specifications && Object.keys(product.specifications).length > 0 ? (
                    <div className="specifications-table">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="spec-row">
                          <div className="spec-label">{key}</div>
                          <div className="spec-value">{value}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted">No specifications available.</p>
                  )}
                </Card.Body>
              </Card>
            </Tab>
          </Tabs>
        </Col>
      </Row>

      {/* Review Modal */}
      <Modal show={showReviewModal} onHide={() => setShowReviewModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Write a Review</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleReviewSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <div className="rating-input">
                {[1, 2, 3, 4, 5].map(star => (
                  <FaStar
                    key={star}
                    className={`star ${star <= reviewForm.rating ? 'text-warning' : 'text-muted'}`}
                    onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                    style={{ cursor: 'pointer' }}
                  />
                ))}
              </div>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Title (Optional)</Form.Label>
              <Form.Control
                type="text"
                value={reviewForm.title}
                onChange={(e) => setReviewForm(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Review title"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={reviewForm.comment}
                onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                placeholder="Share your experience with this product..."
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowReviewModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Submit Review
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default ProductDetail; 