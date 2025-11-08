import Product from '../models/Product.js';  // ← REMOVE { }

export const getProducts = async (req, res) => {
  await seedProducts();
  const products = await Product.find({});
  res.json(products);
};

const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    const products = [
      { name: "Wireless Headphones", price: 79.99, image: "/images/headphones.jpg" },
      { name: "Smart Watch", price: 199.99, image: "/images/smartwatch.jpg" },
      { name: "Laptop Stand", price: 39.99, image: "/images/laptop-stand.jpg" },
      { name: "USB-C Hub", price: 49.99, image: "/images/usb-hub.jpg" },
      { name: "Mechanical Keyboard", price: 129.99, image: "/images/keyboard.jpg" },
      { name: "Webcam 1080p", price: 89.99, image: "/images/webcam.jpg" },
  
    ];
    await Product.insertMany(products);
    console.log('8 products with images seeded');
  }
};