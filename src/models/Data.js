import mongoose from "mongoose";

const DataSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  encryptedPayload: { type: String, required: true }, // The EPLQ predicate-only encryption data
  locationTag: { type: String }, // For tree index optimization
  createdAt: { type: Date, default: Date.now },
});

export const Data = mongoose.models.Data || mongoose.model("Data", DataSchema);
