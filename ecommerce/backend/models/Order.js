const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:     { type: String, required: true },
  image:    { type: String },
  price:    { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 }
});

const orderSchema = new mongoose.Schema({
  user:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderNumber: { type: String, unique: true },
  items:     [orderItemSchema],
  shippingAddress: {
    name:    String,
    street:  String,
    city:    String,
    state:   String,
    zip:     String,
    country: String,
    phone:   String
  },
  paymentMethod:  { type: String, enum: ['stripe', 'cod'], default: 'stripe' },
  paymentResult: {
    id:       String,
    status:   String,
    email:    String,
    updateTime: String
  },
  subtotal:      { type: Number, required: true },
  shippingPrice: { type: Number, default: 0 },
  taxPrice:      { type: Number, default: 0 },
  totalPrice:    { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'],
    default: 'pending'
  },
  isPaid:       { type: Boolean, default: false },
  paidAt:       { type: Date },
  isDelivered:  { type: Boolean, default: false },
  deliveredAt:  { type: Date },
  trackingNumber: { type: String },
  notes:        { type: String }
}, { timestamps: true });

// Auto-generate order number
orderSchema.pre('save', async function (next) {
  if (!this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `ORD-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
