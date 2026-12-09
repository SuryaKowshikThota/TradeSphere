import mongoose from "mongoose";

const HoldingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  symbol: { type: String, required: true },
  quantity: { type: Number, required: true },
  avgPrice: { type: Number, required: true }
});

export default mongoose.models.Holding || mongoose.model("Holding", HoldingSchema);
