import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Button, Table, ProgressBar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaUsers, 
  FaShoppingCart, 
  FaBox, 
  FaDollarSign, 
  FaChartLine,
  FaEye,
  FaEdit,
  FaPlus,
  FaTruck,
  FaCheck,
  FaTimes,
  FaExclamationTriangle
} from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalRevenue: 0,
    recentOrders: [],
    topProducts: [],
    orderStatusCounts: {},
    revenueData: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [overviewRes, ordersRes, productsRes, revenueRes] = await Promise.all([
        axios.get('/api/users/stats/overview'),
        axios.get('/api/orders?limit=5'),
        axios.get('/api/products?limit=5&sort=rating'),
        axios.get('/api/orders/stats/revenue')
      ]);

      setStats({
        totalUsers: overviewRes.data.totalUsers,
        totalOrders: overviewRes.data.totalOrders,
        totalProducts: overviewRes.data.totalProducts,
        totalRevenue: overviewRes.data.totalRevenue,
        recentOrders: ordersRes.data.orders || [],
        topProducts: productsRes.data.products || [],
        orderStatusCounts: overviewRes.data.orderStatusCounts || {},
        revenueData: revenueRes.data.revenueData || []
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

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <FaExclamationTriangle className="text-warning" />,
      processing: <FaTruck className="text-info" />,
      shipped: <FaTruck className="text-primary" />,
      delivered: <FaCheck className="text-success" />,
      cancelled: <FaTimes className="text-danger" />,
      refunded: <FaTimes className="text-secondary" />
    };
    return icons[status] || <FaBox />;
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-2">Admin Dashboard</h1>
          <p className="text-muted mb-0">Overview of your e-commerce platform</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/admin/products" className="btn btn-outline-primary">
            <FaPlus className="me-2" />
            Add Product
          </Link>
          <Link to="/admin/orders" className="btn btn-primary">
            <FaEye className="me-2" />
            View Orders
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col lg={3} md={6} className="mb-3">
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <FaUsers className="text-primary mb-3" size={48} />
              <h3 className="text-primary">{stats.totalUsers.toLocaleString()}</h3>
              <h6 className="card-title">Total Users</h6>
              <p className="text-muted mb-0">Registered customers</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <FaShoppingCart className="text-success mb-3" size={48} />
              <h3 className="text-success">{stats.totalOrders.toLocaleString()}</h3>
              <h6 className="card-title">Total Orders</h6>
              <p className="text-muted mb-0">All time orders</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <FaBox className="text-info mb-3" size={48} />
              <h3 className="text-info">{stats.totalProducts.toLocaleString()}</h3>
              <h6 className="card-title">Total Products</h6>
              <p className="text-muted mb-0">Active products</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <FaDollarSign className="text-warning mb-3" size={48} />
              <h3 className="text-warning">{formatCurrency(stats.totalRevenue)}</h3>
              <h6 className="card-title">Total Revenue</h6>
              <p className="text-muted mb-0">All time revenue</p>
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
                <Link to="/admin/orders" className="btn btn-outline-primary btn-sm">
                  View All Orders
                </Link>
              </div>
            </Card.Header>
            <Card.Body>
              {stats.recentOrders.length > 0 ? (
                <div className="table-responsive">
                  <Table className="table-hover">
                    <thead>
                      <tr>
                        <th>Order #</th>
                        <th>Customer</th>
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
                            <div>
                              <div>{order.user?.firstName} {order.user?.lastName}</div>
                              <small className="text-muted">{order.user?.email}</small>
                            </div>
                          </td>
                          <td>{formatDate(order.createdAt)}</td>
                          <td>
                            <strong>{formatCurrency(order.total)}</strong>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              {getStatusIcon(order.status)}
                              <span className="ms-2">{getStatusBadge(order.status)}</span>
                            </div>
                          </td>
                          <td>
                            <Link 
                              to={`/admin/orders/${order._id}`}
                              className="btn btn-outline-primary btn-sm"
                            >
                              <FaEye /> View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-4">
                  <FaShoppingCart className="text-muted mb-3" size={48} />
                  <h6 className="text-muted">No orders yet</h6>
                  <p className="text-muted">Orders will appear here once customers start shopping</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Order Status Overview */}
        <Col lg={4} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Order Status Overview</h5>
            </Card.Header>
            <Card.Body>
              {Object.entries(stats.orderStatusCounts).map(([status, count]) => (
                <div key={status} className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-capitalize">{status}</span>
                    <span className="text-muted">{count}</span>
                  </div>
                  <ProgressBar 
                    now={(count / stats.totalOrders) * 100} 
                    className="mb-2"
                    variant={status === 'delivered' ? 'success' : 
                            status === 'cancelled' ? 'danger' : 
                            status === 'pending' ? 'warning' : 'primary'}
                  />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Top Products */}
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">Top Products</h5>
                <Link to="/admin/products" className="btn btn-outline-primary btn-sm">
                  Manage Products
                </Link>
              </div>
            </Card.Header>
            <Card.Body>
              {stats.topProducts.length > 0 ? (
                <div className="table-responsive">
                  <Table className="table-hover">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Rating</th>
                        <th>Stock</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.topProducts.map((product) => (
                        <tr key={product._id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <img 
                                src={product.mainImage} 
                                alt={product.name}
                                style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                                className="me-3 rounded"
                              />
                              <div>
                                <div className="fw-bold">{product.name}</div>
                                <small className="text-muted">{product.brand}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <Badge bg="secondary">{product.category}</Badge>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <span className="text-warning me-1">★</span>
                              <span>{product.rating}</span>
                            </div>
                          </td>
                          <td>
                            <span className={product.stock > 0 ? 'text-success' : 'text-danger'}>
                              {product.stock > 0 ? product.stock : 'Out of stock'}
                            </span>
                          </td>
                          <td>
                            <Link 
                              to={`/admin/products/${product._id}`}
                              className="btn btn-outline-primary btn-sm"
                            >
                              <FaEdit /> Edit
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-4">
                  <FaBox className="text-muted mb-3" size={48} />
                  <h6 className="text-muted">No products yet</h6>
                  <p className="text-muted">Add products to see them here</p>
                  <Link to="/admin/products" className="btn btn-primary">
                    Add Product
                  </Link>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Quick Actions */}
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="row g-3">
                <Col md={6}>
                  <Link to="/admin/products" className="text-decoration-none">
                    <Card className="border-0 shadow-sm h-100 text-center quick-action-card">
                      <Card.Body>
                        <FaBox className="text-primary mb-3" size={32} />
                        <h6>Manage Products</h6>
                        <p className="text-muted small mb-0">Add, edit, or remove products</p>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
                <Col md={6}>
                  <Link to="/admin/orders" className="text-decoration-none">
                    <Card className="border-0 shadow-sm h-100 text-center quick-action-card">
                      <Card.Body>
                        <FaShoppingCart className="text-success mb-3" size={32} />
                        <h6>Manage Orders</h6>
                        <p className="text-muted small mb-0">View and update order status</p>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
                <Col md={6}>
                  <Link to="/admin/users" className="text-decoration-none">
                    <Card className="border-0 shadow-sm h-100 text-center quick-action-card">
                      <Card.Body>
                        <FaUsers className="text-info mb-3" size={32} />
                        <h6>Manage Users</h6>
                        <p className="text-muted small mb-0">View customer accounts</p>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
                <Col md={6}>
                  <Link to="/admin/analytics" className="text-decoration-none">
                    <Card className="border-0 shadow-sm h-100 text-center quick-action-card">
                      <Card.Body>
                        <FaChartLine className="text-warning mb-3" size={32} />
                        <h6>Analytics</h6>
                        <p className="text-muted small mb-0">View detailed reports</p>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Revenue Chart Placeholder */}
      <Row>
        <Col md={12}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Revenue Overview</h5>
            </Card.Header>
            <Card.Body>
              <div className="text-center py-5">
                <FaChartLine className="text-muted mb-3" size={64} />
                <h5 className="text-muted">Revenue Chart Coming Soon</h5>
                <p className="text-muted">
                  Interactive charts and analytics will be available in the next update.
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard; 