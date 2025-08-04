import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Alert, Image } from 'react-bootstrap';
import { FaTrash, FaHeart, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Cart = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { 
    items, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getSubtotal, 
    getTax, 
    getShipping, 
    getTotal 
  } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleMoveToWishlist = (product) => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist');
      return;
    }

    if (!isInWishlist(product.id)) {
      addToWishlist(product.id);
      removeFromCart(product.id);
      toast.success(`${product.name} moved to wishlist!`);
    } else {
      toast.error('Item is already in your wishlist');
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to proceed to checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  if (items.length === 0) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <div className="empty-cart">
              <FaShoppingCart size={64} className="text-muted mb-4" />
              <h3>Your cart is empty</h3>
              <p className="text-muted mb-4">
                Looks like you haven't added any items to your cart yet.
              </p>
              <Button variant="primary" size="lg" onClick={handleContinueShopping}>
                <FaArrowLeft className="me-2" />
                Continue Shopping
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1 className="display-5 fw-bold">Shopping Cart</h1>
          <p className="text-muted">
            You have {items.length} item{items.length !== 1 ? 's' : ''} in your cart
          </p>
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Cart Items</h5>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={clearCart}
              >
                <FaTrash className="me-2" />
                Clear Cart
              </Button>
            </Card.Header>
            <Card.Body>
              {items.map((item) => (
                <div key={item.id} className="cart-item mb-4 pb-4 border-bottom">
                  <Row className="align-items-center">
                    <Col md={2}>
                      <Image
                        src={item.image}
                        alt={item.name}
                        className="cart-item-image"
                        fluid
                      />
                    </Col>
                    <Col md={4}>
                      <h6 className="cart-item-title">{item.name}</h6>
                      <div className="cart-item-price">
                        <span className="current-price">{formatPrice(item.price)}</span>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="original-price ms-2">
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                      </div>
                      <div className="cart-item-stock">
                        <small className="text-muted">
                          Stock: {item.stock} available
                        </small>
                      </div>
                    </Col>
                    <Col md={2}>
                      <div className="quantity-controls">
                        <div className="d-flex align-items-center">
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </Button>
                          <span className="mx-3">{item.quantity}</span>
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                          >
                            +
                          </Button>
                        </div>
                      </div>
                    </Col>
                    <Col md={2}>
                      <div className="cart-item-total">
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                      </div>
                    </Col>
                    <Col md={2}>
                      <div className="cart-item-actions">
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="mb-2"
                        >
                          <FaTrash />
                        </Button>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleMoveToWishlist(item)}
                          disabled={isInWishlist(item.id)}
                        >
                          <FaHeart className={isInWishlist(item.id) ? 'text-danger' : ''} />
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="cart-summary">
            <Card.Header>
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="summary-item d-flex justify-content-between mb-2">
                <span>Subtotal ({items.length} items):</span>
                <span>{formatPrice(getSubtotal())}</span>
              </div>
              <div className="summary-item d-flex justify-content-between mb-2">
                <span>Tax (8%):</span>
                <span>{formatPrice(getTax())}</span>
              </div>
              <div className="summary-item d-flex justify-content-between mb-3">
                <span>Shipping:</span>
                <span>
                  {getShipping() === 0 ? (
                    <Badge bg="success">FREE</Badge>
                  ) : (
                    formatPrice(getShipping())
                  )}
                </span>
              </div>
              <hr />
              <div className="summary-total d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="text-primary">{formatPrice(getTotal())}</strong>
              </div>

              {getSubtotal() < 50 && (
                <Alert variant="info" className="mb-3">
                  <small>
                    Add {formatPrice(50 - getSubtotal())} more to get FREE shipping!
                  </small>
                </Alert>
              )}

              <Button
                variant="primary"
                size="lg"
                className="w-100 mb-3"
                onClick={handleCheckout}
                disabled={items.length === 0}
              >
                Proceed to Checkout
              </Button>

              <Button
                variant="outline-secondary"
                className="w-100"
                onClick={handleContinueShopping}
              >
                <FaArrowLeft className="me-2" />
                Continue Shopping
              </Button>
            </Card.Body>
          </Card>

          {/* Promotional Offers */}
          <Card className="mt-3">
            <Card.Header>
              <h6 className="mb-0">Special Offers</h6>
            </Card.Header>
            <Card.Body>
              <div className="offer-item mb-2">
                <Badge bg="success" className="me-2">SAVE10</Badge>
                <small>Get 10% off on orders over $100</small>
              </div>
              <div className="offer-item mb-2">
                <Badge bg="warning" className="me-2">FREESHIP</Badge>
                <small>Free shipping on orders over $50</small>
              </div>
              <div className="offer-item">
                <Badge bg="info" className="me-2">NEWCUST</Badge>
                <small>New customers get 15% off</small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart; 