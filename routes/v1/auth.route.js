const express = require("express");
const {
  login,
  register,
  forgotPassword,
  getLoggedInUserProfile,
  refreshAccessToken,
  refreshAccessToken1,
  resetPassword,
} = require("../../controllers/v1/auth.controller");
const authMiddleware = require("../../middleware/auth.middleware");
const router = express.Router();

router.post("/login", login);

router.post("/register", register);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password", resetPassword);

router.post("/refresh-token", authMiddleware, refreshAccessToken);
router.post("/refresh-token1", authMiddleware, refreshAccessToken1);

router.get("/profile", authMiddleware, getLoggedInUserProfile);

module.exports = router;
