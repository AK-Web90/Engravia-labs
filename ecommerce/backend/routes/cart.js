// routes/cart.js
const express = require('express');
const router = express.Router();
// Cart is handled client-side (localStorage/context) for performance
// This endpoint can sync cart server-side for logged-in users
router.get('/', (req, res) => res.json({ message: 'Cart managed client-side' }));
module.exports = router;
