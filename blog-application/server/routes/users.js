const express = require('express');
const Post = require('../models/Post');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users/profile/:username
// @desc    Get user profile by username
// @access  Public
router.get('/profile/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      .select('-password')
      .populate('postsCount');

    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    res.json({
      user: user.getPublicProfile()
    });

  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ 
      message: 'Server error while fetching user profile' 
    });
  }
});

// @route   GET /api/users/:username/posts
// @desc    Get posts by user
// @access  Public
router.get('/:username/posts', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find({ 
      author: user._id, 
      status: 'published' 
    })
    .populate('author', 'username firstName lastName avatar')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

    const total = await Post.countDocuments({ 
      author: user._id, 
      status: 'published' 
    });

    res.json({
      posts,
      user: {
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatar,
        bio: user.bio
      },
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total
      }
    });

  } catch (error) {
    console.error('Get user posts error:', error);
    res.status(500).json({ 
      message: 'Server error while fetching user posts' 
    });
  }
});

// @route   GET /api/users/my-posts
// @desc    Get current user's posts (including drafts)
// @access  Private
router.get('/my-posts', auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status; // draft, published, archived
    const skip = (page - 1) * limit;

    let query = { author: req.user.userId };
    
    if (status) {
      query.status = status;
    }

    const posts = await Post.find(query)
      .populate('author', 'username firstName lastName avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalPosts: total
      }
    });

  } catch (error) {
    console.error('Get my posts error:', error);
    res.status(500).json({ 
      message: 'Server error while fetching your posts' 
    });
  }
});

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    // Get post statistics
    const totalPosts = await Post.countDocuments({ author: req.user.userId });
    const publishedPosts = await Post.countDocuments({ 
      author: req.user.userId, 
      status: 'published' 
    });
    const draftPosts = await Post.countDocuments({ 
      author: req.user.userId, 
      status: 'draft' 
    });
    const totalViews = await Post.aggregate([
      { $match: { author: user._id } },
      { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);

    // Get recent posts
    const recentPosts = await Post.find({ author: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title status createdAt views');

    res.json({
      stats: {
        totalPosts,
        publishedPosts,
        draftPosts,
        totalViews: totalViews[0]?.totalViews || 0
      },
      recentPosts
    });

  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ 
      message: 'Server error while fetching user statistics' 
    });
  }
});

// @route   GET /api/users/search
// @desc    Search users
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    if (!q) {
      return res.status(400).json({ 
        message: 'Search query is required' 
      });
    }

    const users = await User.find({
      $text: { $search: q }
    })
    .select('-password')
    .sort({ score: { $meta: 'textScore' } })
    .skip(skip)
    .limit(limit);

    const total = await User.countDocuments({
      $text: { $search: q }
    });

    res.json({
      users: users.map(user => user.getPublicProfile()),
      searchQuery: q,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalUsers: total
      }
    });

  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ 
      message: 'Server error while searching users' 
    });
  }
});

module.exports = router; 