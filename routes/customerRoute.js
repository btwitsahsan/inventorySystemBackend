const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { addCustomer } = require("../controllers/customerController");
const router = express.Router();

router.post("/addCustomer", protect, addCustomer)


module.exports = router;