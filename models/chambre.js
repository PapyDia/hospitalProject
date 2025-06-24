import mongoose from "mongoose";

const chambreSchema = mongoose.Schema({
  numero: { type: Number, required: true },
  type: { type: String, enum: ["publique", "privée"], required: true },
  nombreLits: { type: Number, required: true },
  occupation: { type: Boolean, default: false },
});

const chambre = mongoose.model("Chambre", chambreSchema);
export default chambre;
