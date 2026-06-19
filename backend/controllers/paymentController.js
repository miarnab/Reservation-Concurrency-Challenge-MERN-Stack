const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Booking = require('../models/Booking');

// Create payment intent
exports.createPaymentIntent = async (req, res) => {
  try {
    const { bookingId } = req.body;
    
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    if (booking.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.totalPrice * 100), // Stripe uses cents
      currency: 'usd',
      metadata: {
        bookingId: bookingId.toString(),
        userId: req.user.userId
      }
    });
    
    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    res.status(500).json({ message: 'Payment error', error: error.message });
  }
};

// Confirm payment
exports.confirmPayment = async (req, res) => {
  try {
    const { bookingId, paymentIntentId } = req.body;
    
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    if (paymentIntent.status === 'succeeded') {
      const booking = await Booking.findByIdAndUpdate(
        bookingId,
        {
          paymentStatus: 'completed',
          paymentId: paymentIntentId,
          status: 'confirmed'
        },
        { new: true }
      );
      
      res.json({
        message: 'Payment confirmed',
        booking
      });
    } else {
      res.status(400).json({ message: 'Payment not completed' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get payment history
exports.getPaymentHistory = async (req, res) => {
  try {
    const bookings = await Booking.find({ 
      user: req.user.userId,
      paymentStatus: 'completed'
    })
    .populate('destination', 'name thumbnail')
    .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Refund payment
exports.refundPayment = async (req, res) => {
  try {
    const { bookingId, paymentIntentId } = req.body;
    
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId
    });
    
    if (refund.status === 'succeeded') {
      const booking = await Booking.findByIdAndUpdate(
        bookingId,
        {
          paymentStatus: 'refunded',
          status: 'cancelled'
        },
        { new: true }
      );
      
      res.json({
        message: 'Refund processed',
        booking
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Refund error', error: error.message });
  }
};
