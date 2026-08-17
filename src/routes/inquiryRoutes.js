const express = require("express");
const router = express.Router();
const {
  createInquiry,
  getAllInquiries,
  updateInquiryStatus,
  deleteInquiry,
} = require("../controllers/inquiryController");

router.route("/")
  .get(getAllInquiries)
  .post(createInquiry);

router.route("/:id")
  .patch(updateInquiryStatus)
  .delete(deleteInquiry);

module.exports = router;
