import mongoose from "mongoose";

const StockSchema = new mongoose.Schema({
  symbol: { type: String, required: true, unique: true },
  name: String,
  price: Number,
  history: [Number],
  updatedAt: Date
});

export default mongoose.models.Stock || mongoose.model("Stock", StockSchema);
