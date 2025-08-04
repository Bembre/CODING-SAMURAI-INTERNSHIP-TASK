import React, { createContext, useContext, useReducer, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

const initialState = {
  items: JSON.parse(localStorage.getItem('cart')) || [],
  total: 0,
  itemCount: 0
};

const cartReducer = (state, action) => {
  let newItems;
  let newTotal;
  let newItemCount;

  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        newItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        newItems = [...state.items, action.payload];
      }
      
      newTotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      newItemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return {
        ...state,
        items: newItems,
        total: newTotal,
        itemCount: newItemCount
      };

    case 'REMOVE_ITEM':
      newItems = state.items.filter(item => item.id !== action.payload);
      newTotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      newItemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return {
        ...state,
        items: newItems,
        total: newTotal,
        itemCount: newItemCount
      };

    case 'UPDATE_QUANTITY':
      newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      newTotal = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      newItemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return {
        ...state,
        items: newItems,
        total: newTotal,
        itemCount: newItemCount
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        total: 0,
        itemCount: 0
      };

    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload.items || [],
        total: action.payload.total || 0,
        itemCount: action.payload.itemCount || 0
      };

    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    const cartItem = {
      id: product._id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.mainImage,
      quantity,
      stock: product.stock
    };

    dispatch({ type: 'ADD_ITEM', payload: cartItem });
    toast.success(`${product.name} added to cart!`);
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    const item = state.items.find(item => item.id === productId);
    if (item) {
      dispatch({ type: 'REMOVE_ITEM', payload: productId });
      toast.success(`${item.name} removed from cart!`);
    }
  };

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const item = state.items.find(item => item.id === productId);
    if (item && quantity <= item.stock) {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
    } else if (quantity > item.stock) {
      toast.error(`Only ${item.stock} items available in stock!`);
    }
  };

  // Clear cart
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    toast.success('Cart cleared!');
  };

  // Get cart item by ID
  const getCartItem = (productId) => {
    return state.items.find(item => item.id === productId);
  };

  // Check if item is in cart
  const isInCart = (productId) => {
    return state.items.some(item => item.id === productId);
  };

  // Calculate subtotal
  const getSubtotal = () => {
    return state.total;
  };

  // Calculate tax (8%)
  const getTax = () => {
    return state.total * 0.08;
  };

  // Calculate shipping (free over $50)
  const getShipping = () => {
    return state.total > 50 ? 0 : 5.99;
  };

  // Calculate total
  const getTotal = () => {
    return getSubtotal() + getTax() + getShipping();
  };

  // Get cart summary
  const getCartSummary = () => {
    return {
      subtotal: getSubtotal(),
      tax: getTax(),
      shipping: getShipping(),
      total: getTotal(),
      itemCount: state.itemCount
    };
  };

  const value = {
    items: state.items,
    total: state.total,
    itemCount: state.itemCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItem,
    isInCart,
    getSubtotal,
    getTax,
    getShipping,
    getTotal,
    getCartSummary
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}; 