import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

const initialState = {
  items: [],
  loading: false,
  error: null
};

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'LOAD_WISHLIST':
      return {
        ...state,
        items: action.payload,
        loading: false,
        error: null
      };
    case 'ADD_TO_WISHLIST':
      return {
        ...state,
        items: [...state.items, action.payload],
        loading: false,
        error: null
      };
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        items: state.items.filter(item => item.product._id !== action.payload),
        loading: false,
        error: null
      };
    case 'CLEAR_WISHLIST':
      return {
        ...state,
        items: [],
        loading: false,
        error: null
      };
    default:
      return state;
  }
};

export const WishlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);
  const { isAuthenticated } = useAuth();

  // Load wishlist when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadWishlist();
    }
  }, [isAuthenticated]);

  // Load wishlist from API
  const loadWishlist = async () => {
    if (!isAuthenticated) return;

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await axios.get('/api/users/wishlist');
      dispatch({ type: 'LOAD_WISHLIST', payload: response.data });
    } catch (error) {
      console.error('Error loading wishlist:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load wishlist' });
    }
  };

  // Add item to wishlist
  const addToWishlist = async (productId) => {
    if (!isAuthenticated) {
      toast.error('Please login to add items to wishlist');
      return false;
    }

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await axios.post('/api/users/wishlist', { productId });
      
      // Fetch the product details
      const productResponse = await axios.get(`/api/products/${productId}`);
      const wishlistItem = {
        product: productResponse.data,
        addedAt: new Date()
      };
      
      dispatch({ type: 'ADD_TO_WISHLIST', payload: wishlistItem });
      toast.success('Added to wishlist!');
      return true;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add to wishlist';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return false;
    }
  };

  // Remove item from wishlist
  const removeFromWishlist = async (productId) => {
    if (!isAuthenticated) {
      toast.error('Please login to manage wishlist');
      return false;
    }

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await axios.delete(`/api/users/wishlist/${productId}`);
      
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
      toast.success('Removed from wishlist!');
      return true;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to remove from wishlist';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return false;
    }
  };

  // Clear wishlist
  const clearWishlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to manage wishlist');
      return false;
    }

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Remove all items one by one
      for (const item of state.items) {
        await axios.delete(`/api/users/wishlist/${item.product._id}`);
      }
      
      dispatch({ type: 'CLEAR_WISHLIST' });
      toast.success('Wishlist cleared!');
      return true;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to clear wishlist';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return false;
    }
  };

  // Check if item is in wishlist
  const isInWishlist = (productId) => {
    return state.items.some(item => item.product._id === productId);
  };

  // Get wishlist count
  const getWishlistCount = () => {
    return state.items.length;
  };

  // Get wishlist items
  const getWishlistItems = () => {
    return state.items;
  };

  // Move item from wishlist to cart
  const moveToCart = (productId, addToCart) => {
    const wishlistItem = state.items.find(item => item.product._id === productId);
    if (wishlistItem) {
      addToCart(wishlistItem.product);
      removeFromWishlist(productId);
      return true;
    }
    return false;
  };

  const value = {
    items: state.items,
    loading: state.loading,
    error: state.error,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    getWishlistCount,
    getWishlistItems,
    moveToCart,
    loadWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}; 