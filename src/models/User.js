import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // Notice we removed the 'role' field, because everyone in this collection is a user!
  },
  { timestamps: true },
);

// This tells MongoDB to create a collection named "users"
export const User = mongoose.models.User || mongoose.model("User", userSchema);
