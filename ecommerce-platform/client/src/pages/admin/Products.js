import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Button, Table, Modal, Form, Alert, Pagination } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  FaBox, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye, 
  FaSearch,
  FaFilter,
  FaSort,
  FaStar,
  FaStarHalfAlt,
  FaRegStar
} from 'react-icons/fa';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    fetchProducts();
  }, [currentPage, searchTerm, categoryFilter, sortBy, sortOrder]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search: searchTerm,
        category: categoryFilter,
        sortBy,
        sortOrder
      });

      const response = await axios.get(`/api/products?${params}`);
      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (productId, productName) => {
    if (window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      try {
        await axios.delete(`/api/products/${productId}`);
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        toast.error('Failed to delete product');
      }
    }
  };

  const handleToggleActive = async (productId, currentStatus) => {
    try {
      await axios.put(`/api/products/${productId}`, {
        isActive: !currentStatus
      });
      toast.success(`Product ${currentStatus ? 'deactivated' : 'activated'} successfully`);
      fetchProducts();
    } catch (error) {
      console.error('Error updating product status:', error);
      toast.error('Failed to update product status');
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

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-warning" size={12} />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-warning" size={12} />);
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-warning" size={12} />);
    }

    return stars;
  };

  const getDiscountPercentage = (originalPrice, currentPrice) => {
    if (!originalPrice || originalPrice <= currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  };

  const categories = [
    'Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 
    'Beauty', 'Toys', 'Automotive', 'Health', 'Other'
  ];

  const sortOptions = [
    { value: 'createdAt', label: 'Date Created' },
    { value: 'name', label: 'Name' },
    { value: 'price', label: 'Price' },
    { value: 'rating', label: 'Rating' },
    { value: 'stock', label: 'Stock' }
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
          <h1 className="mb-2">Manage Products</h1>
          <p className="text-muted mb-0">Add, edit, and manage your product catalog</p>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <FaPlus className="me-2" />
          Add Product
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>
                  <FaSearch className="me-2" />
                  Search Products
                </Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search by name, brand, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>
                  <FaFilter className="me-2" />
                  Category
                </Form.Label>
                <Form.Select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>
                  <FaSort className="me-2" />
                  Sort By
                </Form.Label>
                <Form.Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={2}>
              <Form.Group>
                <Form.Label>Order</Form.Label>
                <Form.Select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="desc">Descending</option>
                  <option value="asc">Ascending</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Products Table */}
      <Card className="border-0 shadow-sm">
        <Card.Body>
          {products.length === 0 ? (
            <div className="text-center py-5">
              <FaBox className="text-muted mb-3" size={64} />
              <h5 className="text-muted">No products found</h5>
              <p className="text-muted">
                {searchTerm || categoryFilter 
                  ? 'Try adjusting your search or filter criteria'
                  : 'Start by adding your first product'
                }
              </p>
              {!searchTerm && !categoryFilter && (
                <Button variant="primary" onClick={() => setShowModal(true)}>
                  <FaPlus className="me-2" />
                  Add First Product
                </Button>
              )}
            </div>
          ) : (
            <div className="table-responsive">
              <Table className="table-hover">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => {
                    const discountPercentage = getDiscountPercentage(product.originalPrice, product.price);
                    
                    return (
                      <tr key={product._id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img 
                              src={product.mainImage} 
                              alt={product.name}
                              style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                              className="me-3 rounded"
                            />
                            <div>
                              <div className="fw-bold">{product.name}</div>
                              <small className="text-muted">{product.brand}</small>
                              {discountPercentage > 0 && (
                                <Badge bg="danger" className="ms-2">
                                  -{discountPercentage}%
                                </Badge>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>
                          <Badge bg="secondary">{product.category}</Badge>
                        </td>
                        <td>
                          <div>
                            <div className="fw-bold">{formatCurrency(product.price)}</div>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <small className="text-muted text-decoration-line-through">
                                {formatCurrency(product.originalPrice)}
                              </small>
                            )}
                          </div>
                        </td>
                        <td>
                          <span className={product.stock > 0 ? 'text-success' : 'text-danger'}>
                            {product.stock > 0 ? product.stock : 'Out of stock'}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            {renderStars(product.rating)}
                            <span className="ms-2">{product.rating}</span>
                            <small className="text-muted ms-1">
                              ({product.numReviews})
                            </small>
                          </div>
                        </td>
                        <td>
                          <Badge bg={product.isActive ? 'success' : 'danger'}>
                            {product.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </td>
                        <td>
                          <small className="text-muted">
                            {formatDate(product.createdAt)}
                          </small>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <Link
                              to={`/products/${product._id}`}
                              className="btn btn-outline-primary btn-sm"
                              title="View Product"
                            >
                              <FaEye />
                            </Link>
                            <Link
                              to={`/admin/products/${product._id}`}
                              className="btn btn-outline-warning btn-sm"
                              title="Edit Product"
                            >
                              <FaEdit />
                            </Link>
                            <Button
                              variant={product.isActive ? 'outline-danger' : 'outline-success'}
                              size="sm"
                              onClick={() => handleToggleActive(product._id, product.isActive)}
                              title={product.isActive ? 'Deactivate' : 'Activate'}
                            >
                              {product.isActive ? 'Deactivate' : 'Activate'}
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDeleteProduct(product._id, product.name)}
                              title="Delete Product"
                            >
                              <FaTrash />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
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

      {/* Quick Stats */}
      <Row className="mt-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-primary">{products.length}</h4>
              <p className="text-muted mb-0">Total Products</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-success">
                {products.filter(p => p.isActive).length}
              </h4>
              <p className="text-muted mb-0">Active Products</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-warning">
                {products.filter(p => p.stock === 0).length}
              </h4>
              <p className="text-muted mb-0">Out of Stock</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm text-center">
            <Card.Body>
              <h4 className="text-info">
                {products.filter(p => p.rating >= 4).length}
              </h4>
              <p className="text-muted mb-0">Top Rated</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminProducts; 