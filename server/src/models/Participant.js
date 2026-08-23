import mongoose from "mongoose";

const participantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      enum: ["host", "moderator", "participant"],
      default: "participant",
    },

    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },

    socketId: {
      type: String,
      default: null,
    },

    isOnline: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Participant = mongoose.model(
  "Participant",
  participantSchema
);

export default Participant;
