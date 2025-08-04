import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Form, Button, Alert, Modal, Badge } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaCreditCard,
  FaEdit,
  FaTrash,
  FaPlus,
  FaCheck,
  FaTimes
} from 'react-icons/fa';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [editingPayment, setEditingPayment] = useState(null);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bio: '',
    addresses: [],
    paymentMethods: []
  });

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/users/profile');
      setUserData(response.data.user);
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData(e.target);
      const updateData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        phone: formData.get('phone'),
        bio: formData.get('bio')
      };

      const response = await axios.put('/api/users/profile', updateData);
      updateProfile(response.data.user);
      setUserData(response.data.user);
      toast.success('Profile updated successfully!');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update profile';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData(e.target);
      const addressData = {
        type: formData.get('type'),
        street: formData.get('street'),
        city: formData.get('city'),
        state: formData.get('state'),
        zipCode: formData.get('zipCode'),
        country: formData.get('country') || 'United States',
        isDefault: formData.get('isDefault') === 'on'
      };

      if (editingAddress) {
        await axios.put(`/api/users/addresses/${editingAddress._id}`, addressData);
        toast.success('Address updated successfully!');
      } else {
        await axios.post('/api/users/addresses', addressData);
        toast.success('Address added successfully!');
      }

      fetchUserProfile();
      setShowAddressModal(false);
      setEditingAddress(null);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save address';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData(e.target);
      const paymentData = {
        type: formData.get('type'),
        cardNumber: formData.get('cardNumber'),
        expiryMonth: formData.get('expiryMonth'),
        expiryYear: formData.get('expiryYear'),
        cardholderName: formData.get('cardholderName'),
        isDefault: formData.get('isDefault') === 'on'
      };

      if (editingPayment) {
        await axios.put(`/api/users/payment-methods/${editingPayment._id}`, paymentData);
        toast.success('Payment method updated successfully!');
      } else {
        await axios.post('/api/users/payment-methods', paymentData);
        toast.success('Payment method added successfully!');
      }

      fetchUserProfile();
      setShowPaymentModal(false);
      setEditingPayment(null);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to save payment method';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await axios.delete(`/api/users/addresses/${addressId}`);
        toast.success('Address deleted successfully!');
        fetchUserProfile();
      } catch (error) {
        toast.error('Failed to delete address');
      }
    }
  };

  const handleDeletePayment = async (paymentId) => {
    if (window.confirm('Are you sure you want to delete this payment method?')) {
      try {
        await axios.delete(`/api/users/payment-methods/${paymentId}`);
        toast.success('Payment method deleted successfully!');
        fetchUserProfile();
      } catch (error) {
        toast.error('Failed to delete payment method');
      }
    }
  };

  const editAddress = (address) => {
    setEditingAddress(address);
    setShowAddressModal(true);
  };

  const editPayment = (payment) => {
    setEditingPayment(payment);
    setShowPaymentModal(true);
  };

  const getAddressTypeBadge = (type) => {
    const colors = {
      home: 'primary',
      work: 'success',
      other: 'secondary'
    };
    return <Badge bg={colors[type] || 'secondary'}>{type}</Badge>;
  };

  const maskCardNumber = (number) => {
    return `**** **** **** ${number.slice(-4)}`;
  };

  if (loading && !userData.firstName) {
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
      <h1 className="mb-4">My Profile</h1>

      <Row>
        {/* Personal Information */}
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">
                <FaUser className="me-2" />
                Personal Information
              </h5>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleProfileUpdate}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>First Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="firstName"
                        defaultValue={userData.firstName}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Last Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="lastName"
                        defaultValue={userData.lastName}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaEnvelope className="me-2" />
                    Email
                  </Form.Label>
                  <Form.Control
                    type="email"
                    value={userData.email}
                    disabled
                    className="bg-light"
                  />
                  <Form.Text className="text-muted">
                    Email cannot be changed
                  </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaPhone className="me-2" />
                    Phone Number
                  </Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    defaultValue={userData.phone}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Bio</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="bio"
                    rows={3}
                    defaultValue={userData.bio}
                    placeholder="Tell us about yourself..."
                  />
                </Form.Group>

                <Button type="submit" variant="primary" disabled={loading}>
                  {loading ? 'Updating...' : 'Update Profile'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Account Information */}
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Account Information</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <strong>Username:</strong>
                <p className="text-muted">{userData.username}</p>
              </div>
              <div className="mb-3">
                <strong>Member Since:</strong>
                <p className="text-muted">
                  {new Date(userData.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="mb-3">
                <strong>Account Status:</strong>
                <p>
                  <Badge bg={userData.isActive ? 'success' : 'danger'}>
                    {userData.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </p>
              </div>
              <div className="mb-3">
                <strong>Email Verification:</strong>
                <p>
                  <Badge bg={userData.isVerified ? 'success' : 'warning'}>
                    {userData.isVerified ? 'Verified' : 'Not Verified'}
                  </Badge>
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Addresses */}
      <Row>
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaMapMarkerAlt className="me-2" />
                  Addresses
                </h5>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => setShowAddressModal(true)}
                >
                  <FaPlus className="me-1" />
                  Add Address
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              {userData.addresses?.length > 0 ? (
                userData.addresses.map((address, index) => (
                  <div key={address._id} className="border-bottom pb-3 mb-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="d-flex align-items-center mb-2">
                          {getAddressTypeBadge(address.type)}
                          {address.isDefault && (
                            <Badge bg="success" className="ms-2">Default</Badge>
                          )}
                        </div>
                        <p className="mb-1">{address.street}</p>
                        <p className="mb-1">
                          {address.city}, {address.state} {address.zipCode}
                        </p>
                        <p className="mb-0 text-muted">{address.country}</p>
                      </div>
                      <div>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-2"
                          onClick={() => editAddress(address)}
                        >
                          <FaEdit />
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteAddress(address._id)}
                        >
                          <FaTrash />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4">
                  <FaMapMarkerAlt className="text-muted mb-3" size={48} />
                  <h6 className="text-muted">No addresses yet</h6>
                  <p className="text-muted">Add your first address to get started</p>
                  <Button
                    variant="primary"
                    onClick={() => setShowAddressModal(true)}
                  >
                    Add Address
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Payment Methods */}
        <Col lg={6} className="mb-4">
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaCreditCard className="me-2" />
                  Payment Methods
                </h5>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => setShowPaymentModal(true)}
                >
                  <FaPlus className="me-1" />
                  Add Payment Method
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              {userData.paymentMethods?.length > 0 ? (
                userData.paymentMethods.map((payment, index) => (
                  <div key={payment._id} className="border-bottom pb-3 mb-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="d-flex align-items-center mb-2">
                          <Badge bg="primary">{payment.type}</Badge>
                          {payment.isDefault && (
                            <Badge bg="success" className="ms-2">Default</Badge>
                          )}
                        </div>
                        <p className="mb-1">{maskCardNumber(payment.cardNumber)}</p>
                        <p className="mb-1 text-muted">
                          {payment.cardholderName} • Expires {payment.expiryMonth}/{payment.expiryYear}
                        </p>
                      </div>
                      <div>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-2"
                          onClick={() => editPayment(payment)}
                        >
                          <FaEdit />
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeletePayment(payment._id)}
                        >
                          <FaTrash />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4">
                  <FaCreditCard className="text-muted mb-3" size={48} />
                  <h6 className="text-muted">No payment methods yet</h6>
                  <p className="text-muted">Add a payment method for faster checkout</p>
                  <Button
                    variant="primary"
                    onClick={() => setShowPaymentModal(true)}
                  >
                    Add Payment Method
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Address Modal */}
      <Modal show={showAddressModal} onHide={() => {
        setShowAddressModal(false);
        setEditingAddress(null);
      }}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingAddress ? 'Edit Address' : 'Add New Address'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddressSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Address Type</Form.Label>
              <Form.Select name="type" defaultValue={editingAddress?.type || 'home'}>
                <option value="home">Home</option>
                <option value="work">Work</option>
                <option value="other">Other</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Street Address</Form.Label>
              <Form.Control
                type="text"
                name="street"
                defaultValue={editingAddress?.street}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    defaultValue={editingAddress?.city}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>State</Form.Label>
                  <Form.Control
                    type="text"
                    name="state"
                    defaultValue={editingAddress?.state}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>ZIP Code</Form.Label>
                  <Form.Control
                    type="text"
                    name="zipCode"
                    defaultValue={editingAddress?.zipCode}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Country</Form.Label>
                  <Form.Control
                    type="text"
                    name="country"
                    defaultValue={editingAddress?.country || 'United States'}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="isDefault"
                label="Set as default address"
                defaultChecked={editingAddress?.isDefault}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAddressModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Address'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Payment Method Modal */}
      <Modal show={showPaymentModal} onHide={() => {
        setShowPaymentModal(false);
        setEditingPayment(null);
      }}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingPayment ? 'Edit Payment Method' : 'Add Payment Method'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handlePaymentSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Card Type</Form.Label>
              <Form.Select name="type" defaultValue={editingPayment?.type || 'visa'}>
                <option value="visa">Visa</option>
                <option value="mastercard">Mastercard</option>
                <option value="amex">American Express</option>
                <option value="discover">Discover</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Card Number</Form.Label>
              <Form.Control
                type="text"
                name="cardNumber"
                defaultValue={editingPayment?.cardNumber}
                placeholder="1234 5678 9012 3456"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Cardholder Name</Form.Label>
              <Form.Control
                type="text"
                name="cardholderName"
                defaultValue={editingPayment?.cardholderName}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Expiry Month</Form.Label>
                  <Form.Select name="expiryMonth" defaultValue={editingPayment?.expiryMonth}>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                        {String(i + 1).padStart(2, '0')}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Expiry Year</Form.Label>
                  <Form.Select name="expiryYear" defaultValue={editingPayment?.expiryYear}>
                    {Array.from({ length: 10 }, (_, i) => {
                      const year = new Date().getFullYear() + i;
                      return (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      );
                    })}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="isDefault"
                label="Set as default payment method"
                defaultChecked={editingPayment?.isDefault}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Payment Method'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Profile; 