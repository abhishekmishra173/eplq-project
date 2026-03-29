import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // You could add admin-specific fields here later, like "clearanceLevel"
  },
  { timestamps: true },
);

// This tells MongoDB to create a separate collection named "admins"
export const Admin =
  mongoose.models.Admin || mongoose.model("Admin", adminSchema);
