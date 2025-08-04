import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Button, Table, Modal, Form, Alert, Pagination } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaShoppingCart, 
  FaEye, 
  FaEdit, 
  FaTruck, 
  FaCheck, 
  FaTimes,
  FaSearch,
  FaFilter,
  FaDownload,
  FaMapMarkerAlt,
  FaCreditCard,
  FaCalendarAlt
} from 'react-icons/fa';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  useEffect(() => {
    fetchOrders();
  }, [currentPage, searchTerm, statusFilter, dateFilter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search: searchTerm,
        status: statusFilter,
        date: dateFilter
      });

      const response = await axios.get(`/api/orders?${params}`);
      setOrders(response.data.orders);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const viewOrderDetails = async (orderId) => {
    try {
      const response = await axios.get(`/api/orders/${orderId}`);
      setSelectedOrder(response.data.order);
      setShowOrderModal(true);
    } catch (error) {
      console.error('Error fetching order details:', error);
      toast.error('Failed to load order details');
    }
  };

  const updateOrderStatus = async (orderId, newStatus, note = '') => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, {
        status: newStatus,
        note
      });
      toast.success('Order status updated successfully');
      setShowStatusModal(false);
      fetchOrders();
      if (selectedOrder && selectedOrder._id === orderId) {
        const response = await axios.get(`/api/orders/${orderId}`);
        setSelectedOrder(response.data.order);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status');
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

  const getStatusIcon = (status) => {
    const icons = {
      pending: <FaTimes className="text-warning" />,
      processing: <FaEdit className="text-info" />,
      shipped: <FaTruck className="text-primary" />,
      delivered: <FaCheck className="text-success" />,
      cancelled: <FaTimes className="text-danger" />,
      refunded: <FaTimes className="text-secondary" />
    };
    return icons[status] || <FaShoppingCart />;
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

  const getStatusTimeline = (order) => {
    const timeline = [];
    
    timeline.push({
      status: 'Order Placed',
      date: order.createdAt,
      icon: <FaShoppingCart className="text-primary" />,
      completed: true
    });

    if (order.status !== 'pending') {
      timeline.push({
        status: 'Processing',
        date: order.statusHistory?.find(h => h.status === 'processing')?.timestamp,
        icon: <FaEdit className="text-info" />,
        completed: true
      });
    }

    if (['shipped', 'delivered'].includes(order.status)) {
      timeline.push({
        status: 'Shipped',
        date: order.statusHistory?.find(h => h.status === 'shipped')?.timestamp,
        icon: <FaTruck className="text-primary" />,
        completed: true
      });
    }

    if (order.status === 'delivered') {
      timeline.push({
        status: 'Delivered',
        date: order.deliveredAt,
        icon: <FaCheck className="text-success" />,
        completed: true
      });
    }

    if (order.status === 'cancelled') {
      timeline.push({
        status: 'Cancelled',
        date: order.statusHistory?.find(h => h.status === 'cancelled')?.timestamp,
        icon: <FaTimes className="text-danger" />,
        completed: true
      });
    }

    return timeline;
  };

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'refunded', label: 'Refunded' }
  ];

  const dateFilterOptions = [
    { value: '', label: 'All Dates' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' }
  ];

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
          <h1 className="mb-2">Manage Orders</h1>
          <p className="text-muted mb-0">View and manage all customer orders</p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-primary">
            <FaDownload className="me-2" />
            Export Orders
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>
                  <FaSearch className="me-2" />
                  Search Orders
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search by order number, customer name, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>
                  <FaFilter className="me-2" />
                  Status
                </Form.Label>
                <Form.Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  {statusOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>
                  <FaCalendarAlt className="me-2" />
                  Date Range
                </Form.Label>
                <Form.Select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                >
                  {dateFilterOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={2}>
              <Form.Group>
                <Form.Label>&nbsp;</Form.Label>
                <div>
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('');
                      setDateFilter('');
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Orders Table */}
      <Card className="border-0 shadow-sm">
        <Card.Body>
          {orders.length === 0 ? (
            <div className="text-center py-5">
              <FaShoppingCart className="text-muted mb-3" size={64} />
              <h5 className="text-muted">No orders found</h5>
              <p className="text-muted">
                {searchTerm || statusFilter || dateFilter 
                  ? 'Try adjusting your search or filter criteria'
                  : 'Orders will appear here once customers start shopping'
                }
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <Table className="table-hover">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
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
                        <small className="text-muted">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                        </small>
                      </td>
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
                        <div>
                          <div className="text-capitalize">{order.paymentMethod}</div>
                          <Badge bg={order.isPaid ? 'success' : 'warning'}>
                            {order.isPaid ? 'Paid' : 'Pending'}
                          </Badge>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => viewOrderDetails(order._id)}
                            title="View Details"
                          >
                            <FaEye />
                          </Button>
                          <Button
                            variant="outline-warning"
                            size="sm"
                            onClick={() => {
                              setSelectedOrder(order);
                              setShowStatusModal(true);
                            }}
                            title="Update Status"
                          >
                            <FaEdit />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4">
          <Pagination>
            <Pagination.First 
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
            />
            <Pagination.Prev 
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            />
            
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => page === 1 || page === totalPages || 
                (page >= currentPage - 2 && page <= currentPage + 2))
              .map((page, index, array) => (
                <React.Fragment key={page}>
                  {index > 0 && array[index - 1] !== page - 1 && (
                    <Pagination.Ellipsis disabled />
                  )}
                  <Pagination.Item
                    active={page === currentPage}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Pagination.Item>
                </React.Fragment>
              ))}
            
            <Pagination.Next 
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            />
            <Pagination.Last 
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
            />
          </Pagination>
        </div>
      )}

      {/* Order Details Modal */}
      <Modal 
        show={showOrderModal} 
        onHide={() => setShowOrderModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Order Details - {selectedOrder?.orderNumber}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <div>
              {/* Order Status Timeline */}
              <div className="mb-4">
                <h6>Order Status</h6>
                <div className="position-relative">
                  {getStatusTimeline(selectedOrder).map((step, index) => (
                    <div key={index} className="d-flex align-items-center mb-3">
                      <div className="me-3">
                        {step.icon}
                      </div>
                      <div className="flex-grow-1">
                        <div className="d-flex justify-content-between">
                          <strong>{step.status}</strong>
                          <small className="text-muted">
                            {step.date ? formatDate(step.date) : ''}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-4">
                <h6>Order Items</h6>
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="d-flex align-items-center border-bottom pb-3 mb-3">
                    <img 
                      src={item.product?.mainImage} 
                      alt={item.product?.name}
                      style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                      className="me-3"
                    />
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{item.product?.name}</h6>
                      <p className="text-muted mb-1">
                        Quantity: {item.quantity} × {formatCurrency(item.price)}
                      </p>
                      {item.variant && (
                        <small className="text-muted">
                          {item.variant.name}: {item.variant.value}
                        </small>
                      )}
                    </div>
                    <div className="text-end">
                      <strong>{formatCurrency(item.price * item.quantity)}</strong>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <Row>
                <Col md={6}>
                  <div className="mb-4">
                    <h6>
                      <FaMapMarkerAlt className="me-2" />
                      Shipping Address
                    </h6>
                    <div className="border rounded p-3">
                      <p className="mb-1">{selectedOrder.shippingAddress.street}</p>
                      <p className="mb-1">
                        {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}
                      </p>
                      <p className="mb-0">{selectedOrder.shippingAddress.country}</p>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-4">
                    <h6>
                      <FaCreditCard className="me-2" />
                      Payment Information
                    </h6>
                    <div className="border rounded p-3">
                      <p className="mb-1">
                        <strong>Method:</strong> {selectedOrder.paymentMethod}
                      </p>
                      <p className="mb-1">
                        <strong>Status:</strong> 
                        <Badge bg={selectedOrder.isPaid ? 'success' : 'warning'} className="ms-2">
                          {selectedOrder.isPaid ? 'Paid' : 'Pending'}
                        </Badge>
                      </p>
                      {selectedOrder.paidAt && (
                        <p className="mb-0">
                          <strong>Paid on:</strong> {formatDate(selectedOrder.paidAt)}
                        </p>
                      )}
                    </div>
                  </div>
                </Col>
              </Row>

              {/* Order Summary */}
              <div className="border rounded p-3">
                <h6>Order Summary</h6>
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(selectedOrder.subtotal)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax:</span>
                  <span>{formatCurrency(selectedOrder.tax)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping:</span>
                  <span>{formatCurrency(selectedOrder.shippingCost)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <strong>Total:</strong>
                  <strong>{formatCurrency(selectedOrder.total)}</strong>
                </div>
              </div>

              {/* Tracking Information */}
              {selectedOrder.trackingNumber && (
                <div className="mt-4">
                  <h6>Tracking Information</h6>
                  <div className="border rounded p-3">
                    <p className="mb-1">
                      <strong>Tracking Number:</strong> {selectedOrder.trackingNumber}
                    </p>
                    {selectedOrder.estimatedDelivery && (
                      <p className="mb-0">
                        <strong>Estimated Delivery:</strong> {formatDate(selectedOrder.estimatedDelivery)}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Order Notes */}
              {selectedOrder.notes && (
                <div className="mt-4">
                  <h6>Order Notes</h6>
                  <div className="border rounded p-3">
                    <p className="mb-0">{selectedOrder.notes}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowOrderModal(false)}>
            Close
          </Button>
          <Button variant="outline-primary">
            <FaDownload className="me-2" />
            Download Invoice
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Update Status Modal */}
      <Modal show={showStatusModal} onHide={() => setShowStatusModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Order Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>New Status</Form.Label>
              <Form.Select
                defaultValue={selectedOrder?.status}
                onChange={(e) => {
                  // Handle status change
                }}
              >
                {statusOptions.slice(1).map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Note (Optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Add a note about this status update..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowStatusModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="primary"
            onClick={() => {
              // Handle status update
              setShowStatusModal(false);
            }}
          >
            Update Status
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminOrders; 