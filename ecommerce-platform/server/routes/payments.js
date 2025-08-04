const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');

const router = express.Router();

// @route   POST /api/payments/create-payment-intent
// @desc    Create a payment intent for Stripe
// @access  Private
router.post('/create-payment-intent', auth, [
  body('amount').isFloat({ min: 0.5 }).withMessage('Valid amount is required'),
  body('currency').optional().isIn(['usd', 'eur', 'gbp']).withMessage('Valid currency is required'),
  body('orderId').optional().isMongoId().withMessage('Valid order ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { amount, currency = 'usd', orderId } = req.body;

    // Convert amount to cents for Stripe
    const amountInCents = Math.round(amount * 100);

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: currency,
      metadata: {
        userId: req.user.userId,
        orderId: orderId || null
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });

  } catch (error) {
    console.error('Create payment intent error:', error);
    res.status(500).json({ message: 'Payment processing error' });
  }
});

// @route   POST /api/payments/confirm-payment
// @desc    Confirm payment and update order
// @access  Private
router.post('/confirm-payment', auth, [
  body('paymentIntentId').notEmpty().withMessage('Payment intent ID is required'),
  body('orderId').isMongoId().withMessage('Valid order ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { paymentIntentId, orderId } = req.body;

    // Retrieve payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({
        message: 'Payment not completed successfully'
      });
    }

    // Find and update order
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns this order
    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update this order' });
    }

    // Update order payment information
    order.paymentResult = {
      id: paymentIntent.id,
      status: paymentIntent.status,
      update_time: new Date(),
      email_address: paymentIntent.receipt_email
    };

    order.isPaid = true;
    order.paidAt = Date.now();
    order.status = 'processing';

    // Add to status history
    order.statusHistory.push({
      status: 'processing',
      timestamp: Date.now(),
      updatedBy: req.user.userId
    });

    await order.save();

    res.json({
      message: 'Payment confirmed successfully',
      order
    });

  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({ message: 'Payment confirmation error' });
  }
});

// @route   POST /api/payments/webhook
// @desc    Handle Stripe webhooks
// @access  Public
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      console.log('PaymentIntent was successful!', paymentIntent.id);
      
      // Update order if orderId is in metadata
      if (paymentIntent.metadata.orderId) {
        try {
          const order = await Order.findById(paymentIntent.metadata.orderId);
          if (order) {
            order.paymentResult = {
              id: paymentIntent.id,
              status: paymentIntent.status,
              update_time: new Date(),
              email_address: paymentIntent.receipt_email
            };
            order.isPaid = true;
            order.paidAt = Date.now();
            await order.save();
          }
        } catch (error) {
          console.error('Error updating order from webhook:', error);
        }
      }
      break;

    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      console.log('Payment failed:', failedPayment.id);
      break;

    case 'charge.refunded':
      const refund = event.data.object;
      console.log('Charge was refunded:', refund.id);
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

// @route   POST /api/payments/create-refund
// @desc    Create a refund for an order
// @access  Private (Admin)
router.post('/create-refund', auth, [
  body('orderId').isMongoId().withMessage('Valid order ID is required'),
  body('amount').optional().isFloat({ min: 0 }).withMessage('Valid amount is required'),
  body('reason').optional().isString().withMessage('Refund reason is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { orderId, amount, reason = 'customer_request' } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order is paid
    if (!order.isPaid) {
      return res.status(400).json({ message: 'Order is not paid' });
    }

    // Check if payment was made via Stripe
    if (!order.paymentResult || !order.paymentResult.id) {
      return res.status(400).json({ message: 'No payment information found' });
    }

    // Create refund
    const refundAmount = amount ? Math.round(amount * 100) : Math.round(order.total * 100);
    
    const refund = await stripe.refunds.create({
      payment_intent: order.paymentResult.id,
      amount: refundAmount,
      reason: reason
    });

    // Update order
    order.status = 'refunded';
    order.statusHistory.push({
      status: 'refunded',
      timestamp: Date.now(),
      updatedBy: req.user.userId,
      notes: `Refunded: ${(refundAmount / 100).toFixed(2)}`
    });

    await order.save();

    res.json({
      message: 'Refund created successfully',
      refund: {
        id: refund.id,
        amount: refund.amount / 100,
        status: refund.status,
        reason: refund.reason
      },
      order
    });

  } catch (error) {
    console.error('Create refund error:', error);
    res.status(500).json({ message: 'Refund processing error' });
  }
});

// @route   GET /api/payments/methods
// @desc    Get user's saved payment methods
// @access  Private
router.get('/methods', auth, async (req, res) => {
  try {
    // This would typically integrate with Stripe Customer API
    // For now, return empty array
    res.json([]);
  } catch (error) {
    console.error('Get payment methods error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/payments/save-method
// @desc    Save a payment method for future use
// @access  Private
router.post('/save-method', auth, [
  body('paymentMethodId').notEmpty().withMessage('Payment method ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { paymentMethodId } = req.body;

    // Attach payment method to customer
    const paymentMethod = await stripe.paymentMethods.attach(paymentMethodId, {
      customer: req.user.stripeCustomerId // This would need to be stored in user model
    });

    res.json({
      message: 'Payment method saved successfully',
      paymentMethod: {
        id: paymentMethod.id,
        type: paymentMethod.type,
        card: paymentMethod.card ? {
          brand: paymentMethod.card.brand,
          last4: paymentMethod.card.last4,
          expMonth: paymentMethod.card.exp_month,
          expYear: paymentMethod.card.exp_year
        } : null
      }
    });

  } catch (error) {
    console.error('Save payment method error:', error);
    res.status(500).json({ message: 'Error saving payment method' });
  }
});

module.exports = router; 