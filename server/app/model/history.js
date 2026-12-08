/**
 * Cat Booking System
 * Group Member: Yosuke Nakamura (301526834), Tolga Unal (301439216), Yuhan Su (301533347), GYUBIN MUN (301520556), Juan Rojas Calvimontes (301520306)
 * This file sets up a mongoose schema for the booking history (audit trail).
 * One document is saved every time a booking is created, updated or cancelled.
 */

let mongoose = require("mongoose");

let HistoryModel = mongoose.Schema(
  {
    // the booking that was changed
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: "Booking is required.",
      index: true,
    },
    // the user who made the change
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    // saved as text, so the history still shows a name if the user changes or is deleted later
    username: {
      type: String,
      required: "Username is required.",
    },
    action: {
      type: String,
      enum: ["created", "updated", "cancelled"],
      required: "Action is required.",
    },
    // the comment the user wrote, or a short description made by the server
    comment: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    // the fields that changed in an update, for example ["title", "startDate"]
    changes: [String],
    date: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
  },
  {
    collection: "history",
  },
);

// Send "id" instead of "_id" and hide "__v"
HistoryModel.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    delete ret._id;
  },
});

module.exports = mongoose.model("History", HistoryModel);
