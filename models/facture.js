import mongoose from "mongoose";

const factureSchema = new mongoose.Schema({
  patientId: {type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true},
  dateEmission: {type: Date, default: Date.now},
  datePaiement: {type: Date, required: true},
  montantTotal: {type: Number, required: true},
  status: {
    type: String,
    enum: ["payée", "en attente", "annulée"],
    default: "en attente",
    }

});
const facture = mongoose.model("Facture", factureSchema);
export default facture;