const Order = require("../models/Order");

const INITIAL_ORDERS = [
  {
    id: "ord-101",
    orderNumber: "SVN-89241",
    customerName: "Eleanor Vance",
    customerEmail: "eleanor.vance@example.com",
    customerPhone: "+91 98250 12345",
    shippingAddress: "Penthouse 14B, Altamount Road, Mumbai, Maharashtra 400026",
    items: [
      {
        productName: "Sculptural Diamond Ring",
        category: "Rings",
        materialCategory: "gold",
        metal: "18K Yellow Gold",
        carat: "2.0ct",
        size: "US 6.5",
        engraving: "E & J 2026",
        price: 72000,
        quantity: 1,
        image: "/product-ring.png",
      },
    ],
    totalAmount: 72000,
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    fulfillmentStatus: "Setting Diamonds",
    trackingNumber: "BLUEDART-8821934",
    createdAt: "2026-08-14 11:30 AM",
  },
  {
    id: "ord-102",
    orderNumber: "SVN-74190",
    customerName: "Vikram Singhania",
    customerEmail: "vikram.s@holdings.in",
    customerPhone: "+91 99000 88776",
    shippingAddress: "Villa 8, Jubilee Hills, Hyderabad, Telangana 500033",
    items: [
      {
        productName: "Celeste Gold Tennis Bracelet",
        category: "Bracelets",
        materialCategory: "gold",
        metal: "18K White Gold",
        carat: "8.0ctw",
        size: "7.0 inches",
        price: 145000,
        quantity: 1,
        image: "/product-bracelet.png",
      },
    ],
    totalAmount: 145000,
    paymentMethod: "Bank Wire",
    paymentStatus: "Paid",
    fulfillmentStatus: "Quality Inspection",
    trackingNumber: "SEQUEL-EX-99012",
    createdAt: "2026-08-13 04:15 PM",
  },
  {
    id: "ord-103",
    orderNumber: "SVN-63201",
    customerName: "Aaradhya Merchant",
    customerEmail: "aaradhya.m@gmail.com",
    customerPhone: "+91 97123 45678",
    shippingAddress: "B-402, Satellite Road, Ahmedabad, Gujarat 380015",
    items: [
      {
        productName: "Maharani Die-Cast Polki Choker",
        category: "Necklaces",
        materialCategory: "imitation",
        metal: "Die-Cast Brass 24K Micron",
        carat: "N/A",
        size: "Adjustable Dori",
        price: 18500,
        quantity: 1,
        image: "/001.jpg",
      },
      {
        productName: "Nawabi Die-Cast Emerald Jhumkas",
        category: "Earrings",
        materialCategory: "imitation",
        metal: "22K Gold Tone",
        carat: "N/A",
        size: "Standard",
        price: 8900,
        quantity: 1,
        image: "/earrings_product.jpg",
      },
    ],
    totalAmount: 27400,
    paymentMethod: "UPI / QR",
    paymentStatus: "Paid",
    fulfillmentStatus: "Dispatched",
    trackingNumber: "DTDC-SUR-5512",
    createdAt: "2026-08-12 02:40 PM",
  },
];

let inMemoryOrders = [...INITIAL_ORDERS];

// @desc    Create new order
// @route   POST /api/orders
// @access  Public / Customer
const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      city,
      state,
      postalCode,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus,
      paymentGatewayDetails,
    } = req.body;

    if (!customerEmail || !customerName || !items || !items.length) {
      return res.status(400).json({ success: false, message: "Missing required order information." });
    }

    const orderNumber = `SVN-${Math.floor(Math.random() * 90000) + 10000}`;

    const orderData = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customerName,
      customerEmail,
      customerPhone: customerPhone || "N/A",
      shippingAddress: shippingAddress || "Atelier Delivery",
      city: city || "Surat",
      state: state || "Gujarat",
      postalCode: postalCode || "395006",
      items,
      totalAmount: Number(totalAmount) || 0,
      paymentMethod: paymentMethod || "Credit Card",
      paymentStatus: paymentStatus || "Pending Verification",
      fulfillmentStatus: "Order Placed",
      paymentGatewayDetails: paymentGatewayDetails || {},
      createdAt: new Date().toISOString(),
    };

    inMemoryOrders.unshift(orderData);

    let saved = null;
    try {
      saved = await Order.create(orderData);
    } catch (e) {
      console.warn("DB offline in createOrder:", e.message);
    }

    res.status(201).json({
      success: true,
      message: "Order placed successfully. Your bespoke jewelry is entering production.",
      data: saved || orderData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all orders with filter
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    const { status, paymentStatus, search } = req.query;

    let query = {};
    if (status && status !== "all") query.fulfillmentStatus = status;
    if (paymentStatus && paymentStatus !== "all") query.paymentStatus = paymentStatus;
    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: "i" } },
        { customerName: { $regex: search, $options: "i" } },
        { customerEmail: { $regex: search, $options: "i" } },
      ];
    }

    let orders = [];
    try {
      orders = await Order.find(query).sort({ createdAt: -1 });
    } catch (e) {
      console.warn("DB offline in getAllOrders:", e.message);
    }

    if (!orders || orders.length === 0) {
      let filtered = [...inMemoryOrders];
      if (status && status !== "all") {
        filtered = filtered.filter((o) => o.fulfillmentStatus.toLowerCase() === status.toLowerCase());
      }
      if (paymentStatus && paymentStatus !== "all") {
        filtered = filtered.filter((o) => o.paymentStatus.toLowerCase() === paymentStatus.toLowerCase());
      }
      if (search) {
        filtered = filtered.filter(
          (o) =>
            o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
            o.customerName.toLowerCase().includes(search.toLowerCase()) ||
            o.customerEmail.toLowerCase().includes(search.toLowerCase())
        );
      }
      return res.json({ success: true, count: filtered.length, data: filtered });
    }

    res.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get order by reference number or ID
// @route   GET /api/orders/:id
// @access  Public
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    let order = null;
    try {
      order = await Order.findOne({
        $or: [{ orderNumber: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
      });
    } catch (e) {
      console.warn("DB lookup error:", e.message);
    }

    if (!order) {
      order = inMemoryOrders.find((o) => o.id === id || o.orderNumber === id || o._id === id);
    }

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update order fulfillment & tracking status
// @route   PATCH /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { fulfillmentStatus, paymentStatus, trackingNumber } = req.body;

    const index = inMemoryOrders.findIndex((o) => o.id === id || o.orderNumber === id || o._id === id);
    if (index !== -1) {
      if (fulfillmentStatus) inMemoryOrders[index].fulfillmentStatus = fulfillmentStatus;
      if (paymentStatus) inMemoryOrders[index].paymentStatus = paymentStatus;
      if (trackingNumber !== undefined) inMemoryOrders[index].trackingNumber = trackingNumber;
    }

    let updated = null;
    try {
      const updateFields = {};
      if (fulfillmentStatus) updateFields.fulfillmentStatus = fulfillmentStatus;
      if (paymentStatus) updateFields.paymentStatus = paymentStatus;
      if (trackingNumber !== undefined) updateFields.trackingNumber = trackingNumber;

      updated = await Order.findOneAndUpdate(
        { $or: [{ orderNumber: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
        { $set: updateFields },
        { new: true }
      );
    } catch (e) {
      console.warn("DB offline in updateOrderStatus:", e.message);
    }

    res.json({
      success: true,
      message: "Order status updated successfully.",
      data: updated || (index !== -1 ? inMemoryOrders[index] : {}),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  INITIAL_ORDERS,
};
