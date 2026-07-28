const express = require("express");
const authController = require("../controllers/auth.controller");

const authRouter = express.Router();

/**
 *  POST /api/auth/register
 */
authRouter.post('/register', authController.userRegister);

/**
 *  GET /api/auth/get-me
 */
authRouter.get('/get-me', authController.getMe);

/**
 *  GET /api/auth/refresh-token
 */
authRouter.get('/refresh-token', authController.refreshToken);

module.exports = authRouter
