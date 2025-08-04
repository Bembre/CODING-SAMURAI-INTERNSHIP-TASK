const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    minlength: [10, 'Content must be at least 10 characters long']
  },
  excerpt: {
    type: String,
    maxlength: [300, 'Excerpt cannot exceed 300 characters']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Author is required']
  },
  featuredImage: {
    type: String,
    default: ''
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Technology', 'Lifestyle', 'Travel', 'Food', 'Health', 'Education', 'Business', 'Entertainment', 'Other'],
    default: 'Other'
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  readTime: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    content: {
      type: String,
      required: true,
      maxlength: [1000, 'Comment cannot exceed 1000 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for likes count
postSchema.virtual('likesCount').get(function() {
  return this.likes.length;
});

// Virtual for comments count
postSchema.virtual('commentsCount').get(function() {
  return this.comments.length;
});

// Virtual for reading time (estimated)
postSchema.virtual('estimatedReadTime').get(function() {
  const wordsPerMinute = 200;
  const wordCount = this.content.split(' ').length;
  return Math.ceil(wordCount / wordsPerMinute);
});

// Pre-save middleware to calculate read time and create excerpt
postSchema.pre('save', function(next) {
  // Calculate read time
  this.readTime = this.estimatedReadTime;
  
  // Create excerpt if not provided
  if (!this.excerpt && this.content) {
    this.excerpt = this.content.substring(0, 150) + (this.content.length > 150 ? '...' : '');
  }
  
  next();
});

// Index for search
postSchema.index({ 
  title: 'text', 
  content: 'text', 
  tags: 'text',
  category: 'text'
});

// Index for performance
postSchema.index({ author: 1, createdAt: -1 });
postSchema.index({ status: 1, createdAt: -1 });
postSchema.index({ category: 1, createdAt: -1 });
postSchema.index({ isFeatured: 1, createdAt: -1 });

// Static method to get featured posts
postSchema.statics.getFeaturedPosts = function(limit = 5) {
  return this.find({ 
    status: 'published', 
    isFeatured: true 
  })
  .populate('author', 'username firstName lastName avatar')
  .sort({ createdAt: -1 })
  .limit(limit);
};

// Static method to get posts by category
postSchema.statics.getPostsByCategory = function(category, page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  return this.find({ 
    status: 'published', 
    category: category 
  })
  .populate('author', 'username firstName lastName avatar')
  .sort({ createdAt: -1 })
  .skip(skip)
  .limit(limit);
};

// Static method to search posts
postSchema.statics.searchPosts = function(query, page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  return this.find({
    $text: { $search: query },
    status: 'published'
  })
  .populate('author', 'username firstName lastName avatar')
  .sort({ score: { $meta: 'textScore' } })
  .skip(skip)
  .limit(limit);
};

module.exports = mongoose.model('Post', postSchema); 