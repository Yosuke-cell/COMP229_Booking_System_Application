/**
 * Cat Booking System
 * Purrfect Stack | COMP229 | Developers: Gyubin Mun 301520556; Yosuke Nakamura 301526834; Juan Rojas 301520306; Tolga Unal 301439216; Yuhan Su 301533347.
 * This file set up routers for /api/bookings, with CRUD and authentication functions implemented.
 */


var express = require("express");
var router = express.Router();

var BookingController = require("../controller/booking");
var authController = require("../controller/auth");
var HistoryController = require("../controller/history");

// Public route (no token): when each cat is busy.
// It must stay above "/:id", otherwise Express would treat "public" as an id.
router.get("/public", BookingController.getPublicAvailability);

// All other booking routes require a valid token
router.get("/", authController.logtoken, authController.validateToken, BookingController.getList);
router.get("/:id", authController.validateToken, BookingController.getByID);

// History (audit trail) of one booking: owner or admin, newest first
router.get("/:id/history", authController.validateToken, HistoryController.getHistory);

router.post("/", authController.validateToken, BookingController.createBooking);

router.put("/:id", authController.validateToken, BookingController.updateBooking);

router.delete("/:id", authController.validateToken, BookingController.deleteBooking);

module.exports = router;
