import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    avatar: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["Technical", "HR"],
      default: null,
    },

    experience: {
      type: Number,
      default: 0,
    },

    resumeUrl: {
      type: String,
      default: "",
    },

    credits: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;