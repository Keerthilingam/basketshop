/**
 * Seed Script - Initialize Database with Sample Data
 * 
 * This script creates:
 * - 2 sample users (1 admin, 1 regular user)
 * - 15 sample products across different categories
 * 
 * Usage: node scripts/seed.js
 * 
 * Note: This script connects to MongoDB and clears existing data before seeding.
 * Make sure MongoDB is running locally on port 27017.
 */

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import User from '../models/User.js';
import Product from '../models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/basketshop';

// Sample users data
const usersData = [
  {
    name: 'Admin User',
    email: 'admin@basketshop.com',
    password: 'Admin@123',
    role: 'admin',
    phone: '9999999999',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'User@123',
    role: 'user',
    phone: '9876543210',
  },
];

// Sample products data
const productsData = [
  // Fruits
  {
    name: 'Fresh Apples',
    description: 'Crisp and juicy red apples',
    category: 'fruits',
    price: 120,
    originalPrice: 150,
    stock: 50,
    unit: 'kg',
    tags: ['red', 'fresh', 'organic'],
    isFeatured: true,
  },
  {
    name: 'Bananas',
    description: 'Golden ripe bananas',
    category: 'fruits',
    price: 50,
    originalPrice: 60,
    stock: 100,
    unit: 'kg',
    tags: ['yellow', 'fresh'],
    isFeatured: true,
  },
  {
    name: 'Mangoes',
    description: 'Sweet and juicy mangoes',
    category: 'fruits',
    price: 180,
    originalPrice: 220,
    stock: 30,
    unit: 'kg',
    tags: ['tropical', 'seasonal'],
  },
  // Vegetables
  {
    name: 'Tomatoes',
    description: 'Fresh and ripe tomatoes',
    category: 'vegetables',
    price: 40,
    originalPrice: 50,
    stock: 80,
    unit: 'kg',
    tags: ['red', 'fresh'],
    isFeatured: true,
  },
  {
    name: 'Carrots',
    description: 'Crunchy orange carrots',
    category: 'vegetables',
    price: 35,
    originalPrice: 45,
    stock: 70,
    unit: 'kg',
    tags: ['orange', 'organic'],
  },
  {
    name: 'Onions',
    description: 'White onions',
    category: 'vegetables',
    price: 30,
    originalPrice: 40,
    unit: 'kg',
    stock: 100,
    tags: ['white', 'fresh'],
  },
  // Dairy
  {
    name: 'Whole Milk',
    description: 'Fresh whole milk - 1 Liter',
    category: 'dairy',
    price: 60,
    originalPrice: 70,
    stock: 50,
    unit: 'l',
    tags: ['milk', 'dairy'],
    isFeatured: true,
  },
  {
    name: 'Yogurt',
    description: 'Greek yogurt - 500g',
    category: 'dairy',
    price: 100,
    originalPrice: 120,
    stock: 40,
    unit: 'pack',
    tags: ['yogurt', 'protein'],
  },
  {
    name: 'Cheddar Cheese',
    description: 'Premium cheddar cheese - 200g',
    category: 'dairy',
    price: 250,
    originalPrice: 300,
    stock: 25,
    unit: 'pack',
    tags: ['cheese', 'premium'],
  },
  // Bakery
  {
    name: 'Wheat Bread',
    description: 'Fresh wheat bread - 500g',
    category: 'bakery',
    price: 40,
    originalPrice: 50,
    stock: 60,
    unit: 'pack',
    tags: ['bread', 'fresh'],
    isFeatured: true,
  },
  {
    name: 'Croissants',
    description: 'Butter croissants - Pack of 4',
    category: 'bakery',
    price: 120,
    originalPrice: 150,
    stock: 30,
    unit: 'pack',
    tags: ['croissants', 'bakery'],
  },
  // Beverages
  {
    name: 'Orange Juice',
    description: 'Fresh orange juice - 1 Liter',
    category: 'beverages',
    price: 80,
    originalPrice: 100,
    stock: 45,
    unit: 'l',
    tags: ['juice', 'fresh'],
    isFeatured: true,
  },
  // Snacks
  {
    name: 'Potato Chips',
    description: 'Crispy potato chips - 200g',
    category: 'snacks',
    price: 60,
    originalPrice: 70,
    stock: 80,
    unit: 'pack',
    tags: ['chips', 'snacks'],
  },
  // Household
  {
    name: 'Dish Soap',
    description: 'Antibacterial dish soap - 500ml',
    category: 'household',
    price: 80,
    originalPrice: 100,
    stock: 100,
    unit: 'pack',
    tags: ['soap', 'cleaning'],
    isFeatured: true,
  },
  // Personal Care
  {
    name: 'Toothpaste',
    description: 'Fluoride toothpaste - 100g',
    category: 'personal-care',
    price: 50,
    originalPrice: 65,
    stock: 150,
    unit: 'pack',
    tags: ['dental', 'care'],
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create users
    const createdUsers = await User.insertMany(usersData);
    console.log(`✓ Created ${createdUsers.length} users`);
    console.log('  - Admin: admin@basketshop.com / Admin@123');
    console.log('  - User: john@example.com / User@123');

    // Create products
    const productsWithSeller = productsData.map((product) => ({
      ...product,
      seller: createdUsers[0]._id, // Assign first admin as seller
    }));

    const createdProducts = await Product.insertMany(productsWithSeller);
    console.log(`✓ Created ${createdProducts.length} products`);

    // Summary
    console.log('\n========== SEED DATA SUMMARY ==========');
    console.log(`Users: ${createdUsers.length}`);
    console.log(`Products: ${createdProducts.length}`);
    console.log('======================================\n');

    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error.message);
    process.exit(1);
  }
}

// Run the seed script
seedDatabase();
