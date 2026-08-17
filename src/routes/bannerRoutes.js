const express = require("express");
const router = express.Router();
const {
  getSiteVisuals,
  updateSiteVisuals,
  resetSiteVisuals,
} = require("../controllers/bannerController");

router.route("/")
  .get(getSiteVisuals)
  .put(updateSiteVisuals);

router.post("/reset", resetSiteVisuals);

module.exports = router;
