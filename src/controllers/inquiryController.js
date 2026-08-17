const Inquiry = require("../models/Inquiry");

const INITIAL_INQUIRIES = [
  {
    id: "inq-1",
    name: "Natasha Kapoor",
    email: "natasha.k@studio.com",
    phone: "+91 98200 44332",
    inquiryType: "bespoke-ring",
    message:
      "Seeking a 3.5 carat emerald cut lab diamond ring set in an east-west platinum bezel for our wedding in November.",
    status: "CAD Dispatched",
    createdAt: "2026-08-14 10:15 AM",
  },
  {
    id: "inq-2",
    name: "Karan Johar Patel",
    email: "karan.patel@export.in",
    phone: "+91 96380 11223",
    inquiryType: "atelier-visit",
    message:
      "Would like to schedule a private walkthrough of your Surat diamond setting salon next Tuesday afternoon.",
    status: "In Discussion",
    createdAt: "2026-08-13 06:50 PM",
  },
  {
    id: "inq-3",
    name: "Simran Gill",
    email: "simran.gill99@outlook.com",
    phone: "+91 98880 77665",
    inquiryType: "sizing-help",
    message: "Please dispatch a complimentary multi-sizer ring belt kit to my address in Chandigarh.",
    status: "New",
    createdAt: "2026-08-13 01:20 PM",
  },
];

let inMemoryInquiries = [...INITIAL_INQUIRIES];

// @desc    Submit new concierge inquiry
// @route   POST /api/inquiries
// @access  Public
const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, inquiryType, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Name, email, and message are required." });
    }

    const newInquiry = {
      id: `inq-${Date.now()}`,
      name,
      email,
      phone: phone || "N/A",
      inquiryType: inquiryType || "bespoke-ring",
      message,
      status: "New",
      createdAt: new Date().toISOString(),
    };

    inMemoryInquiries.unshift(newInquiry);

    let saved = null;
    try {
      saved = await Inquiry.create(newInquiry);
    } catch (e) {
      console.warn("DB offline in createInquiry:", e.message);
    }

    res.status(201).json({
      success: true,
      message: "Thank you. An atelier master artisan will reach out to you within 24 business hours.",
      data: saved || newInquiry,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all inquiries
// @route   GET /api/inquiries
// @access  Private/Admin
const getAllInquiries = async (req, res) => {
  try {
    const { status, type } = req.query;

    let query = {};
    if (status && status !== "all") query.status = status;
    if (type && type !== "all") query.inquiryType = type;

    let inquiries = [];
    try {
      inquiries = await Inquiry.find(query).sort({ createdAt: -1 });
    } catch (e) {
      console.warn("DB offline in getAllInquiries:", e.message);
    }

    if (!inquiries || inquiries.length === 0) {
      let filtered = [...inMemoryInquiries];
      if (status && status !== "all") {
        filtered = filtered.filter((i) => i.status.toLowerCase() === status.toLowerCase());
      }
      if (type && type !== "all") {
        filtered = filtered.filter((i) => i.inquiryType.toLowerCase() === type.toLowerCase());
      }
      return res.json({ success: true, count: filtered.length, data: filtered });
    }

    res.json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update inquiry status
// @route   PATCH /api/inquiries/:id
// @access  Private/Admin
const updateInquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    const index = inMemoryInquiries.findIndex((i) => i.id === id || i._id?.toString() === id);
    if (index !== -1) {
      if (status) inMemoryInquiries[index].status = status;
      if (adminNotes) inMemoryInquiries[index].adminNotes = adminNotes;
    }

    let updated = null;
    try {
      updated = await Inquiry.findByIdAndUpdate(
        id,
        { $set: { status, adminNotes } },
        { new: true }
      );
    } catch (e) {
      console.warn("DB offline in updateInquiryStatus:", e.message);
    }

    res.json({
      success: true,
      message: "Inquiry status updated.",
      data: updated || (index !== -1 ? inMemoryInquiries[index] : {}),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete inquiry
// @route   DELETE /api/inquiries/:id
// @access  Private/Admin
const deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;
    inMemoryInquiries = inMemoryInquiries.filter((i) => i.id !== id && i._id?.toString() !== id);

    try {
      await Inquiry.findByIdAndDelete(id);
    } catch (e) {
      console.warn("DB offline in deleteInquiry:", e.message);
    }

    res.json({
      success: true,
      message: "Inquiry removed from records.",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createInquiry,
  getAllInquiries,
  updateInquiryStatus,
  deleteInquiry,
  INITIAL_INQUIRIES,
};
