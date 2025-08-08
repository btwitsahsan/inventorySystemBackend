const express = require("express");
const { registerUser, loginUser, logout, getUser, checkLoginStatus, addCustomer } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();


router.post("/register", registerUser)
router.post("/login", loginUser)
router.post("/logout", logout)
router.post("/getUser", protect, getUser)
router.post("/checkLoginStatus", checkLoginStatus)


module.exports = router;