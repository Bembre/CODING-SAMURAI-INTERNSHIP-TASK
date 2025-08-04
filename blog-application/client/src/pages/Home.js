import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaEye, FaHeart, FaComment, FaClock, FaUser } from 'react-icons/fa';
import axios from 'axios';
import { format } from 'date-fns';

const Home = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const [featuredRes, recentRes] = await Promise.all([
          axios.get('/api/posts/featured'),
          axios.get('/api/posts?limit=6')
        ]);

        setFeaturedPosts(featuredRes.data.posts);
        setRecentPosts(recentRes.data.posts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const categories = [
    { name: 'Technology', color: 'primary', icon: '💻' },
    { name: 'Lifestyle', color: 'success', icon: '🌟' },
    { name: 'Travel', color: 'info', icon: '✈️' },
    { name: 'Food', color: 'warning', icon: '🍕' },
    { name: 'Health', color: 'danger', icon: '💪' },
    { name: 'Education', color: 'secondary', icon: '📚' }
  ];

  const PostCard = ({ post }) => (
    <Card className="h-100 post-card shadow-sm">
      {post.featuredImage && (
        <Card.Img 
          variant="top" 
          src={post.featuredImage} 
          style={{ height: '200px', objectFit: 'cover' }}
        />
      )}
      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="primary" className="me-2">{post.category}</Badge>
          {post.tags?.slice(0, 2).map((tag, index) => (
            <Badge key={index} bg="light" text="dark" className="me-1">
              #{tag}
            </Badge>
          ))}
        </div>
        
        <Card.Title className="h5 mb-3">
          <Link to={`/posts/${post._id}`} className="text-decoration-none text-dark">
            {post.title}
          </Link>
        </Card.Title>
        
        <Card.Text className="text-muted flex-grow-1">
          {post.excerpt}
        </Card.Text>
        
        <div className="mt-auto">
          <div className="d-flex align-items-center mb-2">
            {post.author?.avatar ? (
              <img
                src={post.author.avatar}
                alt={post.author.username}
                className="rounded-circle me-2"
                style={{ width: '24px', height: '24px', objectFit: 'cover' }}
              />
            ) : (
              <FaUser className="me-2 text-muted" />
            )}
            <small className="text-muted">
              {post.author?.firstName} {post.author?.lastName}
            </small>
          </div>
          
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">
              {format(new Date(post.createdAt), 'MMM dd, yyyy')}
            </small>
            <div className="d-flex gap-3 text-muted">
              <small className="d-flex align-items-center">
                <FaEye className="me-1" />
                {post.views}
              </small>
              <small className="d-flex align-items-center">
                <FaHeart className="me-1" />
                {post.likesCount || 0}
              </small>
              <small className="d-flex align-items-center">
                <FaComment className="me-1" />
                {post.commentsCount || 0}
              </small>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );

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
    <div className="fade-in">
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Share Your Story with the World
              </h1>
              <p className="lead mb-4">
                Join our community of writers and readers. Create beautiful blog posts, 
                share your experiences, and connect with like-minded people.
              </p>
              <div className="d-flex gap-3">
                <Button as={Link} to="/register" size="lg" variant="light">
                  Get Started
                </Button>
                <Button as={Link} to="/posts" size="lg" variant="outline-light">
                  Explore Posts
                </Button>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <div className="bg-white bg-opacity-10 rounded-3 p-4">
                <h3 className="mb-3">📝 Start Writing Today</h3>
                <p className="mb-0">
                  Create your first blog post and share your thoughts with the world.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-5">
          <Container>
            <h2 className="text-center mb-5">Featured Posts</h2>
            <Row>
              {featuredPosts.map((post) => (
                <Col key={post._id} lg={4} md={6} className="mb-4">
                  <PostCard post={post} />
                </Col>
              ))}
            </Row>
          </Container>
        </section>
      )}

      {/* Categories */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">Explore Categories</h2>
          <Row>
            {categories.map((category) => (
              <Col key={category.name} lg={2} md={4} sm={6} className="mb-3">
                <Card 
                  as={Link} 
                  to={`/posts?category=${category.name}`}
                  className="text-center text-decoration-none h-100 shadow-sm"
                >
                  <Card.Body>
                    <div className="mb-2" style={{ fontSize: '2rem' }}>
                      {category.icon}
                    </div>
                    <Card.Title className="h6 mb-0">{category.name}</Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Recent Posts */}
      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <h2>Recent Posts</h2>
            <Button as={Link} to="/posts" variant="outline-primary">
              View All Posts
            </Button>
          </div>
          <Row>
            {recentPosts.map((post) => (
              <Col key={post._id} lg={4} md={6} className="mb-4">
                <PostCard post={post} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-dark text-white">
        <Container className="text-center">
          <h2 className="mb-4">Ready to Start Writing?</h2>
          <p className="lead mb-4">
            Join thousands of writers who are already sharing their stories on BlogHub.
          </p>
          <Button as={Link} to="/register" size="lg" variant="primary">
            Create Your Account
          </Button>
        </Container>
      </section>
    </div>
  );
};

export default Home; 