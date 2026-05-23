/**
 * Seed Script — populates MongoDB with sample categories, products & admin user
 * Run: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const User     = require('./models/User');
const Category = require('./models/Category');
const Product  = require('./models/Product');

const CATEGORIES = [
  { name: 'Electronics',   description: 'Phones, laptops, gadgets' },
  { name: 'Fashion',       description: 'Clothing, shoes, accessories' },
  { name: 'Home & Living', description: 'Furniture, decor, kitchen' },
  { name: 'Sports',        description: 'Fitness, outdoor, sports gear' },
  { name: 'Books',         description: 'Fiction, non-fiction, academic' },
  { name: 'Beauty',        description: 'Skincare, makeup, grooming' },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
  console.log('✅ Connected to MongoDB');

  // Clear existing data
  await Promise.all([User.deleteMany(), Category.deleteMany(), Product.deleteMany()]);
  console.log('🗑️  Cleared existing data');

  // Create admin user
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@shopnow.com',
    password: 'admin123',
    role: 'admin'
  });
  console.log('👤 Admin created — email: admin@shopnow.com | password: admin123');

  // Create categories
  const cats = await Category.insertMany(CATEGORIES);
  console.log(`📂 ${cats.length} categories created`);

  // Create sample products
  const products = [
    { name: 'iPhone 15 Pro', description: 'Latest Apple flagship with A17 Pro chip, titanium frame, and 48MP camera system.', price: 129999, comparePrice: 139999, category: cats[0]._id, brand: 'Apple', stock: 50, sku: 'APL-IP15P', images: ['https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=400&hei=400&fmt=p-jpg'], tags: ['mobile', 'apple', 'iphone'], isFeatured: true },
    { name: 'Samsung Galaxy S24 Ultra', description: 'Samsung flagship with S-Pen, 200MP camera, and AI features.', price: 124999, comparePrice: 134999, category: cats[0]._id, brand: 'Samsung', stock: 35, sku: 'SAM-S24U', images: ['https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-ultra-s928-sm-s928bzkcins-thumb-539425386?$650_519_PNG$'], tags: ['mobile', 'samsung', 'android'], isFeatured: true },
    { name: 'MacBook Air M3', description: '15-inch MacBook Air with M3 chip, 18-hour battery life, and stunning Liquid Retina display.', price: 134900, comparePrice: 144900, category: cats[0]._id, brand: 'Apple', stock: 20, sku: 'APL-MBA-M3', images: ['https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=400&hei=400&fmt=jpeg'], tags: ['laptop', 'apple', 'macbook'], isFeatured: true },
    { name: 'Sony WH-1000XM5 Headphones', description: 'Industry-leading noise cancelling wireless headphones with up to 30 hours battery life.', price: 24990, comparePrice: 29990, category: cats[0]._id, brand: 'Sony', stock: 60, sku: 'SNY-WH1000XM5', images: ['https://m.media-amazon.com/images/I/51aXvjzcukL._AC_SX679_.jpg'], tags: ['headphones', 'sony', 'audio'] },
    { name: 'Nike Air Max 270', description: 'The Nike Air Max 270 delivers unrivaled comfort with the tallest Air unit yet.', price: 10995, comparePrice: 12995, category: cats[1]._id, brand: 'Nike', stock: 80, sku: 'NK-AM270', images: ['https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/awjogtv5gbwgexyg3lyz/air-max-270-shoes.png'], tags: ['shoes', 'nike', 'sneakers'], isFeatured: true },
    { name: 'Levi\'s 511 Slim Jeans', description: 'Classic slim-fit jeans with stretch technology for all-day comfort.', price: 2999, comparePrice: 3999, category: cats[1]._id, brand: 'Levi\'s', stock: 120, sku: 'LVI-511-32', images: ['https://lsco.scene7.com/is/image/lscoproductimages/045112217-front-pdp?wid=400'], tags: ['jeans', 'levis', 'fashion'] },
    { name: 'IKEA KALLAX Shelf Unit', description: 'Versatile shelf unit that can be used as a room divider, TV bench, or bookcase.', price: 4999, comparePrice: 5999, category: cats[2]._id, brand: 'IKEA', stock: 15, sku: 'IKA-KALLAX-4', images: ['https://www.ikea.com/in/en/images/products/kallax-shelf-unit-white__0644757_pe702939_s5.jpg'], tags: ['furniture', 'shelf', 'ikea'] },
    { name: 'Dyson V15 Detect Vacuum', description: 'Laser dust detection, auto-adjusting suction, and scientific proof of a deep clean.', price: 52900, comparePrice: 58900, category: cats[2]._id, brand: 'Dyson', stock: 12, sku: 'DYS-V15', images: ['https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/products/vacuums/v15/images/variants/dyson-v15-detect-absolute-yellow-nickel.png?wid=400'], tags: ['vacuum', 'dyson', 'home'], isFeatured: true },
    { name: 'Yoga Mat Premium', description: 'Extra thick 6mm non-slip yoga mat with carrying strap. Ideal for home and gym workouts.', price: 1299, comparePrice: 1799, category: cats[3]._id, brand: 'FitLife', stock: 200, sku: 'FIT-YM-6MM', images: ['https://m.media-amazon.com/images/I/71nfSPyJgFL._AC_SX679_.jpg'], tags: ['yoga', 'fitness', 'mat'] },
    { name: 'Atomic Habits — James Clear', description: 'An easy & proven way to build good habits & break bad ones. #1 New York Times bestseller.', price: 399, comparePrice: 499, category: cats[4]._id, brand: 'Penguin', stock: 500, sku: 'BK-ATOMIC', images: ['https://m.media-amazon.com/images/I/81wgcld4wxL._AC_UF1000,1000_QL80_.jpg'], tags: ['book', 'self-help', 'habits'] },
    { name: 'The Psychology of Money', description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel.', price: 299, comparePrice: 399, category: cats[4]._id, brand: 'Jaico', stock: 400, sku: 'BK-PSYMONEY', images: ['https://m.media-amazon.com/images/I/71g2ednj0JL._AC_UF1000,1000_QL80_.jpg'], tags: ['book', 'finance', 'money'] },
    { name: 'Mamaearth Vitamin C Face Serum', description: 'Brightening face serum with 10% Vitamin C + Turmeric for radiant skin.', price: 499, comparePrice: 699, category: cats[5]._id, brand: 'Mamaearth', stock: 300, sku: 'MME-VCF-30', images: ['https://mamaearth.in/media/catalog/product/v/i/vitamin_c_face_serum_with_vitamin_c_turmeric_for_skin_illumination_30ml_2.jpg'], tags: ['serum', 'skincare', 'vitaminc'], isFeatured: true },
  ];

  const created = await Product.insertMany(products);
  console.log(`📦 ${created.length} products created`);

  console.log('\n🎉 Seed complete! You can now start the server.');
  console.log('   Admin login: admin@shopnow.com / admin123\n');
  mongoose.disconnect();
}

seed().catch(err => {
  console.error('❌ Seed failed:', err.message);
  mongoose.disconnect();
  process.exit(1);
});
