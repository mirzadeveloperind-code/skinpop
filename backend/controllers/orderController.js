
const Order = require('../models/Order');
const Product = require('../models/Product');

// Create new order
const createOrder = async (req, res) => {
  try {
    const { customer, items, paymentMethod } = req.body;

    // Validate customer details
    const requiredFields = [
      'fullName',
      'email',
      'phone',
      'address',
      'city',
      'pinCode'
    ];

    const missingField = requiredFields.some(
      (field) => !customer?.[field]?.toString().trim()
    );

    if (missingField) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all customer details.'
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your cart is empty.'
      });
    }

    const orderItems = [];
    let totalAmount = 0;

    // Verify products and calculate total on the server
    for (const item of items) {
      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Invalid product quantity.'
        });
      }

      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.'
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}.`
        });
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image
      });

      totalAmount += product.price * quantity;
    }

    const order = await Order.create({
      customer,
      items: orderItems,
      totalAmount,
      paymentMethod: paymentMethod || 'COD'
    });

    // Reduce product stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -item.quantity }
      });
    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order
    });

  } catch (error) {
    console.error('Order creation error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to place order.'
    });
  }
};

module.exports = { createOrder };
