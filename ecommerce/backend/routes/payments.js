const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

// @POST /api/payments/create-intent
router.post('/create-intent', protect, async (req, res) => {
  try {
    const { amount, currency = 'inr', orderId } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to paise
      currency,
      metadata: { orderId, userId: req.user.id.toString() }
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @POST /api/payments/webhook (Stripe webhook - raw body)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  if (event.type === 'payment_intent.succeeded') {
    const { orderId } = event.data.object.metadata;
    await Order.findByIdAndUpdate(orderId, {
      isPaid: true,
      paidAt: new Date(),
      status: 'confirmed',
      paymentResult: {
        id: event.data.object.id,
        status: event.data.object.status,
        updateTime: new Date().toISOString()
      }
    });
  }

  res.json({ received: true });
});

module.exports = router;
