import Cart from '../models/Cart.js';
import Product from '../models/Product.js';


const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
};

export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: 'guest' });
    if (!cart) {
      cart = await Cart.create({ userId: 'guest' });
    }
    await cart.populate('items.product');
    const total = calculateTotal(cart.items);
    res.json({ items: cart.items, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addToCart = async (req, res) => {
  const { productId, qty = 1 } = req.body;
  if (!productId) return res.status(400).json({ message: 'Product ID required' });

  try {
    let cart = await Cart.findOne({ userId: 'guest' });
    if (!cart) cart = await Cart.create({ userId: 'guest' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const existingItem = cart.items.find(
      item => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.qty += qty;
    } else {
      cart.items.push({ product: productId, qty });
    }

    await cart.populate('items.product');
    cart.total = calculateTotal(cart.items);
    await cart.save();

    res.json({ items: cart.items, total: cart.total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeFromCart = async (req, res) => {
  const { id } = req.params;
  try {
    const cart = await Cart.findOne({ userId: 'guest' });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.items = cart.items.filter(item => item._id.toString() !== id);

    await cart.populate('items.product');
    cart.total = calculateTotal(cart.items);
    await cart.save();

    res.json({ items: cart.items, total: cart.total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const checkout = async (req, res) => {
  const { name, email, cartItems } = req.body;

  if (!name || !email || !cartItems || cartItems.length === 0) {
    return res.status(400).json({ message: 'Invalid checkout data' });
  }

  try {
    const total = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);

    const receipt = {
      receiptId: `REC-${Date.now()}`,
      name,
      email,
      items: cartItems,
      total,
      timestamp: new Date().toISOString()
    };

    await Cart.findOneAndUpdate(
      { userId: 'guest' },
      { items: [], total: 0 }
    );

    res.json(receipt);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};