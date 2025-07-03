import mongoose from "mongoose";

const factureSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  dateEmission: { type: Date, default: Date.now() },
  datePaiement: { type: Date, required: true },
  montantTotal: { type: String, required: true },
  status: {
    type: String,
    enum: ["payée", "en attente", "annulée"],
    default: "en attente",
  },
});
const Facture = mongoose.model("Facture", factureSchema);
export default Facture;
