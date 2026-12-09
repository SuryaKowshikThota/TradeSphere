import mongoose from "mongoose";
import { START_CASH } from "@/lib/constants";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  cashBalance: { type: Number, default: START_CASH },
  resetCodeHash: String,
  resetExpires: Date
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);
