import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Button, ProgressBar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaShoppingCart, 
  FaHeart, 
  FaBox, 
  FaUser, 
  FaCreditCard, 
  FaTruck,
  FaStar,
  FaEye
} from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    averageOrderValue: 0,
    favoriteCategory: '',
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, ordersRes] = await Promise.all([
        axios.get('/api/users/stats'),
        axios.get('/api/orders/my-orders?limit=5')
      ]);

      setStats({
        ...statsRes.data,
        recentOrders: ordersRes.data.orders || []
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: 'warning',
      processing: 'info',
      shipped: 'primary',
      delivered: 'success',
      cancelled: 'danger',
      refunded: 'secondary'
    };
    return <Badge bg={statusColors[status] || 'secondary'}>{status}</Badge>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4">Welcome back, {user?.firstName}!</h1>
        </div>
      </div>

      {/* Quick Stats */}
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <FaShoppingCart className="text-primary mb-2" size={24} />
              <h5 className="card-title">Cart Items</h5>
              <h3 className="text-primary">{itemCount}</h3>
              <Link to="/cart" className="btn btn-outline-primary btn-sm">
                View Cart
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <FaHeart className="text-danger mb-2" size={24} />
              <h5 className="card-title">Wishlist</h5>
              <h3 className="text-danger">{wishlistItems.length}</h3>
              <Link to="/wishlist" className="btn btn-outline-danger btn-sm">
                View Wishlist
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <FaBox className="text-success mb-2" size={24} />
              <h5 className="card-title">Total Orders</h5>
              <h3 className="text-success">{stats.totalOrders}</h3>
              <Link to="/orders" className="btn btn-outline-success btn-sm">
                View Orders
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center">
              <FaCreditCard className="text-info mb-2" size={24} />
              <h5 className="card-title">Total Spent</h5>
              <h3 className="text-info">{formatCurrency(stats.totalSpent)}</h3>
              <small className="text-muted">Lifetime</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Recent Orders */}
        <Col lg={8} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Recent Orders</h5>
                <Link to="/orders" className="btn btn-outline-primary btn-sm">
                  View All Orders
                </Link>
              </div>
            </Card.Header>
            <Card.Body>
              {stats.recentOrders.length > 0 ? (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Order #</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentOrders.map((order) => (
                        <tr key={order._id}>
                          <td>
                            <strong>{order.orderNumber}</strong>
                          </td>
                          <td>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                          <td>
                            <strong>{formatCurrency(order.total)}</strong>
                          </td>
                          <td>{getStatusBadge(order.status)}</td>
                          <td>
                            <Link 
                              to={`/orders/${order._id}`}
                              className="btn btn-outline-primary btn-sm"
                            >
                              <FaEye /> View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-4">
                  <FaBox className="text-muted mb-3" size={48} />
                  <h6 className="text-muted">No orders yet</h6>
                  <p className="text-muted">Start shopping to see your orders here</p>
                  <Link to="/products" className="btn btn-primary">
                    Start Shopping
                  </Link>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Account Stats */}
        <Col lg={4} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Account Statistics</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Average Order Value</span>
                  <span className="text-primary">
                    {formatCurrency(stats.averageOrderValue)}
                  </span>
                </div>
                <ProgressBar 
                  now={(stats.averageOrderValue / 100) * 100} 
                  className="mb-3"
                />
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Favorite Category</span>
                  <span className="text-success">
                    {stats.favoriteCategory || 'None yet'}
                  </span>
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Account Level</span>
                  <span className="text-warning">
                    {stats.totalSpent > 1000 ? 'Gold' : 
                     stats.totalSpent > 500 ? 'Silver' : 'Bronze'}
                  </span>
                </div>
              </div>

              <hr />

              <div className="d-grid gap-2">
                <Link to="/profile" className="btn btn-outline-primary">
                  <FaUser className="me-2" />
                  Edit Profile
                </Link>
                <Link to="/products" className="btn btn-outline-success">
                  <FaShoppingCart className="me-2" />
                  Continue Shopping
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row>
        <Col md={6} className="mb-4">
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <FaTruck className="text-primary mb-3" size={48} />
              <h5>Track Your Orders</h5>
              <p className="text-muted">
                Check the status of your recent orders and track their delivery
              </p>
              <Link to="/orders" className="btn btn-primary">
                Track Orders
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-4">
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <FaStar className="text-warning mb-3" size={48} />
              <h5>Write Reviews</h5>
              <p className="text-muted">
                Share your experience with products you've purchased
              </p>
              <Link to="/orders" className="btn btn-warning">
                Write Reviews
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard; 