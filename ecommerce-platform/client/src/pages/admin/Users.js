import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Button, Table, Modal, Form, Alert, Pagination } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaUsers, 
  FaEye, 
  FaEdit, 
  FaTrash, 
  FaSearch,
  FaFilter,
  FaUserCheck,
  FaUserTimes,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaShoppingCart,
  FaDollarSign
} from 'react-icons/fa';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [currentPage, searchTerm, roleFilter, statusFilter]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search: searchTerm,
        role: roleFilter,
        status: statusFilter
      });

      const response = await axios.get(`/api/users?${params}`);
      setUsers(response.data.users);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const viewUserDetails = async (userId) => {
    try {
      const response = await axios.get(`/api/users/${userId}`);
      setSelectedUser(response.data.user);
      setShowUserModal(true);
    } catch (error) {
      console.error('Error fetching user details:', error);
      toast.error('Failed to load user details');
    }
  };

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      await axios.put(`/api/users/${userId}`, {
        isActive: !currentStatus
      });
      toast.success(`User ${currentStatus ? 'deactivated' : 'activated'} successfully`);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user status:', error);
      toast.error('Failed to update user status');
    }
  };

  const deleteUser = async (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
      try {
        await axios.delete(`/api/users/${userId}`);
        toast.success('User deleted successfully');
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        toast.error('Failed to delete user');
      }
    }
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

  const getRoleBadge = (role) => {
    const colors = {
      customer: 'primary',
      admin: 'danger'
    };
    return <Badge bg={colors[role] || 'secondary'}>{role}</Badge>;
  };

  const getStatusBadge = (isActive) => {
    return (
      <Badge bg={isActive ? 'success' : 'danger'}>
        {isActive ? 'Active' : 'Inactive'}
      </Badge>
    );
  };

  const roleOptions = [
    { value: '', label: 'All Roles' },
    { value: 'customer', label: 'Customer' },
    { value: 'admin', label: 'Admin' }
  ];

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' }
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
          <h1 className="mb-2">Manage Users</h1>
          <p className="text-muted mb-0">View and manage customer accounts</p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-primary">
            <FaEnvelope className="me-2" />
            Send Email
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
                  Search Users
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search by name, email, or username..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>
                  <FaFilter className="me-2" />
                  Role
                </Form.Label>
                <Form.Select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  {roleOptions.map(option => (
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
                  <FaUserCheck className="me-2" />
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
            <Col md={2}>
              <Form.Group>
                <Form.Label>&nbsp;</Form.Label>
                <div>
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => {
                      setSearchTerm('');
                      setRoleFilter('');
                      setStatusFilter('');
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

      {/* Users Table */}
      <Card className="border-0 shadow-sm">
        <Card.Body>
          {users.length === 0 ? (
            <div className="text-center py-5">
              <FaUsers className="text-muted mb-3" size={64} />
              <h5 className="text-muted">No users found</h5>
              <p className="text-muted">
                {searchTerm || roleFilter || statusFilter 
                  ? 'Try adjusting your search or filter criteria'
                  : 'Users will appear here once they register'
                }
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <Table className="table-hover">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Orders</th>
                    <th>Total Spent</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="avatar-placeholder me-3">
                            {user.avatar ? (
                              <img 
                                src={user.avatar} 
                                alt={user.firstName}
                                className="rounded-circle"
                                style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                              />
                            ) : (
                              <div 
                                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                style={{ width: '40px', height: '40px' }}
                              >
                                {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="fw-bold">{user.firstName} {user.lastName}</div>
                            <small className="text-muted">@{user.username}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <div>{user.email}</div>
                          {user.phone && (
                            <small className="text-muted">
                              <FaPhone className="me-1" />
                              {user.phone}
                            </small>
                          )}
                        </div>
                      </td>
                      <td>{getRoleBadge(user.role)}</td>
                      <td>{getStatusBadge(user.isActive)}</td>
                      <td>
                        <small className="text-muted">
                          {formatDate(user.createdAt)}
                        </small>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <FaShoppingCart className="text-muted me-1" />
                          <span>{user.orderCount || 0}</span>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <FaDollarSign className="text-success me-1" />
                          <span>{formatCurrency(user.totalSpent || 0)}</span>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => viewUserDetails(user._id)}
                            title="View Details"
                          >
                            <FaEye />
                          </Button>
                          <Button
                            variant={user.isActive ? 'outline-danger' : 'outline-success'}
                            size="sm"
                            onClick={() => toggleUserStatus(user._id, user.isActive)}
                            title={user.isActive ? 'Deactivate' : 'Activate'}
                          >
                            {user.isActive ? <FaUserTimes /> : <FaUserCheck />}
                          </Button>
                          {user.role !== 'admin' && (
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => deleteUser(user._id, `${user.firstName} ${user.lastName}`)}
                              title="Delete User"
                            >
                              <FaTrash />
                            </Button>
                          )}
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

      {/* User Details Modal */}
      <Modal 
        show={showUserModal} 
        onHide={() => setShowUserModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            User Details - {selectedUser?.firstName} {selectedUser?.lastName}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <div>
              {/* User Information */}
              <Row>
                <Col md={6}>
                  <div className="mb-4">
                    <h6>Personal Information</h6>
                    <div className="border rounded p-3">
                      <p className="mb-1">
                        <strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}
                      </p>
                      <p className="mb-1">
                        <strong>Username:</strong> @{selectedUser.username}
                      </p>
                      <p className="mb-1">
                        <strong>Email:</strong> {selectedUser.email}
                      </p>
                      {selectedUser.phone && (
                        <p className="mb-1">
                          <strong>Phone:</strong> {selectedUser.phone}
                        </p>
                      )}
                      {selectedUser.bio && (
                        <p className="mb-0">
                          <strong>Bio:</strong> {selectedUser.bio}
                        </p>
                      )}
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-4">
                    <h6>Account Information</h6>
                    <div className="border rounded p-3">
                      <p className="mb-1">
                        <strong>Role:</strong> {getRoleBadge(selectedUser.role)}
                      </p>
                      <p className="mb-1">
                        <strong>Status:</strong> {getStatusBadge(selectedUser.isActive)}
                      </p>
                      <p className="mb-1">
                        <strong>Email Verified:</strong> 
                        <Badge bg={selectedUser.isVerified ? 'success' : 'warning'} className="ms-2">
                          {selectedUser.isVerified ? 'Verified' : 'Not Verified'}
                        </Badge>
                      </p>
                      <p className="mb-0">
                        <strong>Member Since:</strong> {formatDate(selectedUser.createdAt)}
                      </p>
                    </div>
                  </div>
                </Col>
              </Row>

              {/* User Statistics */}
              <div className="mb-4">
                <h6>User Statistics</h6>
                <Row>
                  <Col md={3}>
                    <div className="border rounded p-3 text-center">
                      <h4 className="text-primary">{selectedUser.orderCount || 0}</h4>
                      <p className="text-muted mb-0">Total Orders</p>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="border rounded p-3 text-center">
                      <h4 className="text-success">{formatCurrency(selectedUser.totalSpent || 0)}</h4>
                      <p className="text-muted mb-0">Total Spent</p>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="border rounded p-3 text-center">
                      <h4 className="text-info">{selectedUser.addresses?.length || 0}</h4>
                      <p className="text-muted mb-0">Addresses</p>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="border rounded p-3 text-center">
                      <h4 className="text-warning">{selectedUser.paymentMethods?.length || 0}</h4>
                      <p className="text-muted mb-0">Payment Methods</p>
                    </div>
                  </Col>
                </Row>
              </div>

              {/* Addresses */}
              {selectedUser.addresses && selectedUser.addresses.length > 0 && (
                <div className="mb-4">
                  <h6>Addresses</h6>
                  {selectedUser.addresses.map((address, index) => (
                    <div key={index} className="border rounded p-3 mb-2">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <Badge bg="secondary" className="mb-2">{address.type}</Badge>
                          {address.isDefault && (
                            <Badge bg="success" className="ms-2">Default</Badge>
                          )}
                          <p className="mb-1">{address.street}</p>
                          <p className="mb-1">
                            {address.city}, {address.state} {address.zipCode}
                          </p>
                          <p className="mb-0">{address.country}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Recent Activity */}
              <div className="mb-4">
                <h6>Recent Activity</h6>
                <div className="border rounded p-3">
                  <p className="text-muted mb-0">
                    Last login: {selectedUser.lastLogin ? formatDate(selectedUser.lastLogin) : 'Never'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowUserModal(false)}>
            Close
          </Button>
          <Button variant="outline-primary">
            <FaEnvelope className="me-2" />
            Send Message
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Quick Stats */}
      <Row className="mt-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-primary">{users.length}</h4>
              <p className="text-muted mb-0">Total Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-success">
                {users.filter(u => u.isActive).length}
              </h4>
              <p className="text-muted mb-0">Active Users</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-info">
                {users.filter(u => u.role === 'customer').length}
              </h4>
              <p className="text-muted mb-0">Customers</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-warning">
                {users.filter(u => u.role === 'admin').length}
              </h4>
              <p className="text-muted mb-0">Admins</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminUsers; 