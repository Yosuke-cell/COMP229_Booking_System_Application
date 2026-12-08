/**
 * Cat Booking System
 * Group Member: Yosuke Nakamura (301526834), Tolga Unal (301439216), Yuhan Su (301533347), GYUBIN MUN (301520556), Juan Rojas Calvimontes (301520306)
 * This file saves and reads the booking history (audit trail).
 * The booking controller calls record() after every create, update and cancel.
 */

let HistoryModel = require("../model/history");
let BookingModel = require("../model/booking");
let UserModel = require("../model/user");

const MAX_COMMENT_LENGTH = 500;

// Booking fields that we compare to describe an update, with a readable name for each
const TRACKED_FIELDS = {
  title: "title",
  description: "notes",
  catName: "cat name",
  startDate: "start time",
  endDate: "end time",
  status: "status",
};

// Reads the optional "comment" from the request body and removes it,
// so it is not saved as a booking field.
// Returns { comment } or { error } with a message for a 400 response.
module.exports.readComment = function (req) {
  let comment = req.body ? req.body.comment : undefined;
  if (req.body) {
    delete req.body.comment;
  }
  if (comment === undefined || comment === null) {
    return { comment: "" };
  }
  if (typeof comment !== "string") {
    return { error: "Comment must be text." };
  }
  comment = comment.trim();
  if (comment.length > MAX_COMMENT_LENGTH) {
    return { error: "Comment can be at most " + MAX_COMMENT_LENGTH + " characters." };
  }
  return { comment: comment };
};

// Compares a booking before and after an update and returns the changed field names
module.exports.changedFields = function (before, after) {
  let changed = [];
  Object.keys(TRACKED_FIELDS).forEach(function (field) {
    let oldValue = before[field] instanceof Date ? before[field].getTime() : before[field];
    let newValue = after[field] instanceof Date ? after[field].getTime() : after[field];
    if ((oldValue || "") !== (newValue || "")) {
      changed.push(field);
    }
  });
  return changed;
};

// Turns ["title", "startDate"] into "Changed title and start time."
function describe(action, changes) {
  if (action === "created") return "Booking created.";
  if (action === "cancelled") return "Booking cancelled.";
  if (!changes || changes.length === 0) return "Saved without changes.";
  let names = changes.map(function (field) { return TRACKED_FIELDS[field]; });
  let last = names.pop();
  return "Changed " + (names.length ? names.join(", ") + " and " : "") + last + ".";
}

// Saves one history entry. The username comes from the database, because tokens
// made before this feature do not carry a username. Old accounts without a
// username are shown with their email.
module.exports.record = async function (req, bookingId, action, comment, changes) {
  let user = await UserModel.findById(req.auth.id).select("username email");
  let username = (user && (user.username || user.email)) || req.auth.email || "unknown user";

  return await HistoryModel.create({
    booking: bookingId,
    user: req.auth.id,
    username: username,
    action: action,
    comment: comment || describe(action, changes),
    changes: changes || [],
  });
};

// GET /api/bookings/:id/history (token needed, owner or admin)
// Returns the history of one booking, newest first
module.exports.getHistory = async function (req, res, next) {
  try {
    let booking = await BookingModel.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }
    if (booking.user.toString() !== req.auth.id && !req.auth.admin) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view the history of this booking.",
      });
    }

    let list = await HistoryModel.find({ booking: booking._id }).sort({ date: -1, _id: -1 });

    res.json({
      success: true,
      message: "Booking history retrieved successfully.",
      data: list,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
