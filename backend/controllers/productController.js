import Product from '../models/Product.js';
import asyncHandler from 'express-async-handler';

/**
 * @desc    Get all products with filters and search
 * @route   GET /api/products
 * @access  Public
 * @query   category, search, page, limit, sort
 */
export const getAllProducts = asyncHandler(async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10, sort = '-createdAt' } = req.query;

    // Build filter object
    let filter = { isActive: true };

    // Category filter
    if (category && category !== 'all') {
      filter.category = category;
    }

    // Search filter - searches in name, description, tags
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const total = await Product.countDocuments(filter);

    // Fetch products
    const products = await Product.find(filter)
      .populate('seller', 'name avatar')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message,
    });
  }
});

/**
 * @desc    Get single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
export const getProductById = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('seller', 'name avatar email phone')
      .populate('reviews.user', 'name avatar');

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * @desc    Create new product (Admin only)
 * @route   POST /api/products
 * @access  Private/Admin
 */
export const createProduct = asyncHandler(async (req, res) => {
  try {
    const { name, description, price, category, stock, unit, images, tags } = req.body;

    // Validation
    if (!name || !description || !price || !category || stock === undefined || !unit) {
      res.status(400);
      throw new Error('Please provide all required fields');
    }

    if (price < 0) {
      res.status(400);
      throw new Error('Price cannot be negative');
    }

    if (stock < 0) {
      res.status(400);
      throw new Error('Stock cannot be negative');
    }

    // Create product
    const product = new Product({
      name,
      description,
      price,
      originalPrice: price,
      category,
      stock,
      unit,
      images: images || [],
      tags: tags || [],
      seller: req.user._id,
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    res.status(error.status || 400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * @desc    Update product (Admin only)
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
export const updateProduct = asyncHandler(async (req, res) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Check authorization
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to update this product');
    }

    // Update fields
    const { name, description, price, stock, category, images, tags, isActive } = req.body;

    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) {
      if (price < 0) throw new Error('Price cannot be negative');
      product.price = price;
    }
    if (stock !== undefined) {
      if (stock < 0) throw new Error('Stock cannot be negative');
      product.stock = stock;
    }
    if (category) product.category = category;
    if (images) product.images = images;
    if (tags) product.tags = tags;
    if (isActive !== undefined) product.isActive = isActive;

    product = await product.save();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error) {
    res.status(error.status || 400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * @desc    Delete product (Admin only)
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Check authorization
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to delete this product');
    }

    await Product.deleteOne({ _id: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    res.status(error.status || 400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * @desc    Get featured products
 * @route   GET /api/products/featured
 * @access  Public
 */
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({ isActive: true, isFeatured: true })
      .limit(8)
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching featured products',
      error: error.message,
    });
  }
});

/**
 * @desc    Get products by category
 * @route   GET /api/products/category/:category
 * @access  Public
 */
export const getProductsByCategory = asyncHandler(async (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 10, page = 1 } = req.query;

    const skip = (page - 1) * limit;

    const total = await Product.countDocuments({ category, isActive: true });
    const products = await Product.find({ category, isActive: true })
      .skip(skip)
      .limit(parseInt(limit))
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products by category',
      error: error.message,
    });
  }
});

/**
 * @desc    Add review to product
 * @route   POST /api/products/:id/reviews
 * @access  Private
 */
export const addProductReview = asyncHandler(async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || !comment) {
      res.status(400);
      throw new Error('Please provide rating and comment');
    }

    if (rating < 1 || rating > 5) {
      res.status(400);
      throw new Error('Rating must be between 1 and 5');
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Check if user already reviewed
    const reviewed = product.reviews.find(
      (review) => review.user.toString() === req.user._id.toString()
    );

    if (reviewed) {
      res.status(400);
      throw new Error('You already reviewed this product');
    }

    product.reviews.push({
      user: req.user._id,
      rating,
      comment,
    });

    product.calculateAverageRating();
    await product.save();

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      data: product,
    });
  } catch (error) {
    res.status(error.status || 400).json({
      success: false,
      message: error.message,
    });
  }
});
