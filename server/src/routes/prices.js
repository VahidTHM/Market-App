const express = require("express");
const { getMarketPrices } = require("../services/marketService");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const prices = await getMarketPrices();

    res.json({
      success: true,
      updatedAt: new Date().toISOString(),
      data: prices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch prices",
    });
  }
});

module.exports = router;