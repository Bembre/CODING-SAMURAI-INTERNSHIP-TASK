import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Badge, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaHeart, 
  FaShoppingCart, 
  FaTrash, 
  FaEye,
  FaStar,
  FaStarHalfAlt,
  FaRegStar
} from 'react-icons/fa';

const Wishlist = () => {
  const { items: wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handleMoveToCart = async (product) => {
    try {
      setLoading(true);
      await addToCart(product, 1);
      await removeFromWishlist(product._id);
      toast.success(`${product.name} moved to cart!`);
    } catch (error) {
      console.error('Error moving to cart:', error);
      toast.error('Failed to move item to cart');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to remove ${productName} from your wishlist?`)) {
      try {
        await removeFromWishlist(productId);
        toast.success('Item removed from wishlist');
      } catch (error) {
        console.error('Error removing from wishlist:', error);
        toast.error('Failed to remove item from wishlist');
      }
    }
  };

  const handleClearWishlist = async () => {
    if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
      try {
        await clearWishlist();
        toast.success('Wishlist cleared successfully');
      } catch (error) {
        console.error('Error clearing wishlist:', error);
        toast.error('Failed to clear wishlist');
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-warning" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-warning" />);
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-warning" />);
    }

    return stars;
  };

  const getDiscountPercentage = (originalPrice, currentPrice) => {
    if (!originalPrice || originalPrice <= currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <FaHeart className="text-muted mb-4" size={80} />
          <h2 className="text-muted mb-3">Your Wishlist is Empty</h2>
          <p className="text-muted mb-4">
            Start adding items to your wishlist to save them for later!
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-2">My Wishlist</h1>
          <p className="text-muted mb-0">
            {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} in your wishlist
          </p>
        </div>
        <div className="d-flex gap-2">
          <Button
            variant="outline-danger"
            onClick={handleClearWishlist}
            disabled={wishlistItems.length === 0}
          >
            <FaTrash className="me-2" />
            Clear All
          </Button>
          <Link to="/products" className="btn btn-primary">
            <FaShoppingCart className="me-2" />
            Continue Shopping
          </Link>
        </div>
      </div>

      <Row>
        {wishlistItems.map((wishlistItem) => {
          const product = wishlistItem.product;
          const discountPercentage = getDiscountPercentage(product.originalPrice, product.price);

          return (
            <Col key={wishlistItem._id} lg={4} md={6} className="mb-4">
              <Card className="h-100 border-0 shadow-sm product-card">
                <div className="position-relative">
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    className="card-img-top"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  {discountPercentage > 0 && (
                    <Badge
                      bg="danger"
                      className="position-absolute top-0 start-0 m-2"
                    >
                      -{discountPercentage}%
                    </Badge>
                  )}
                  <div className="position-absolute top-0 end-0 m-2">
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleRemoveFromWishlist(product._id, product.name)}
                      className="rounded-circle"
                      style={{ width: '35px', height: '35px' }}
                    >
                      <FaTrash size={12} />
                    </Button>
                  </div>
                </div>

                <Card.Body className="d-flex flex-column">
                  <div className="mb-2">
                    <Badge bg="secondary" className="me-2">
                      {product.category}
                    </Badge>
                    {product.brand && (
                      <Badge bg="info" variant="outline">
                        {product.brand}
                      </Badge>
                    )}
                  </div>

                  <h5 className="card-title mb-2">{product.name}</h5>

                  <div className="mb-2">
                    <div className="d-flex align-items-center mb-1">
                      {renderStars(product.rating)}
                      <span className="ms-2 text-muted">
                        ({product.numReviews} reviews)
                      </span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="d-flex align-items-center">
                      <span className="h5 text-primary mb-0">
                        {formatCurrency(product.price)}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-muted text-decoration-line-through ms-2">
                          {formatCurrency(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted">
                      Stock: {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                    </small>
                  </div>

                  <div className="mt-auto">
                    <div className="d-grid gap-2">
                      <Button
                        variant="primary"
                        onClick={() => handleMoveToCart(product)}
                        disabled={loading || product.stock === 0}
                      >
                        <FaShoppingCart className="me-2" />
                        {loading ? 'Moving...' : 'Move to Cart'}
                      </Button>
                      <Link
                        to={`/products/${product._id}`}
                        className="btn btn-outline-secondary"
                      >
                        <FaEye className="me-2" />
                        View Details
                      </Link>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Summary Card */}
      <Card className="border-0 shadow-sm mt-4">
        <Card.Body>
          <Row className="align-items-center">
            <Col md={6}>
              <h5 className="mb-2">Wishlist Summary</h5>
              <p className="text-muted mb-0">
                You have {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} in your wishlist
              </p>
            </Col>
            <Col md={6} className="text-md-end">
              <div className="d-flex gap-2 justify-content-md-end">
                <Button
                  variant="outline-danger"
                  onClick={handleClearWishlist}
                  disabled={wishlistItems.length === 0}
                >
                  <FaTrash className="me-2" />
                  Clear Wishlist
                </Button>
                <Link to="/cart" className="btn btn-primary">
                  <FaShoppingCart className="me-2" />
                  View Cart
                </Link>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Recommendations */}
      <div className="mt-5">
        <h3 className="mb-4">You might also like</h3>
        <Row>
          <Col md={12}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="text-center py-5">
                <FaHeart className="text-muted mb-3" size={48} />
                <h5 className="text-muted">Personalized recommendations coming soon!</h5>
                <p className="text-muted">
                  We're working on bringing you personalized product recommendations based on your wishlist.
                </p>
                <Link to="/products" className="btn btn-outline-primary">
                  Browse All Products
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Wishlist; 