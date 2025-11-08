import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, default: 1 }
});

const cartSchema = new mongoose.Schema({
  userId: { type: String, default: 'guest' }, 
  items: [cartItemSchema],
  total: { type: Number, default: 0 }
});

export default mongoose.model('Cart', cartSchema);