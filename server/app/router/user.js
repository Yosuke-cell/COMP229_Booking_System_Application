/**
 * Cat Booking System
 * Purrfect Stack | COMP229 | Developers: Gyubin Mun 301520556; Yosuke Nakamura 301526834; Juan Rojas 301520306; Tolga Unal 301439216; Yuhan Su 301533347.
 * This file set up routers for /api/users, with CRUD and authentication functions implemented.
 */


var express = require("express");
var router = express.Router();

var UsersController = require("../controller/user");
var authController = require("../controller/auth");

// Public routes (no token yet when signing up or signing in)
router.post("/signin", authController.signin);
router.post("/", UsersController.createUser);

// Protected routes (token required)
router.get("/", authController.logtoken, authController.validateToken, UsersController.getList);
router.get("/:id", authController.validateToken, UsersController.getByID);

router.put("/:id", authController.validateToken, UsersController.updateUser);

router.delete("/:id", authController.validateToken, UsersController.deleteUser);

module.exports = router;
