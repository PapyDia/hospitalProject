import mongoose from "mongoose";

const hospitalisationSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  chambreId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chambre",
    required: true,
  },
  dateAdmission: {
    type: Date,
    required: true,
  },
  dateSortie: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ["en cours", "terminée", "annulée"],
    default: "en cours",
  },
  facture: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Facture",
  },
});

const hospitalisation = mongoose.model(
  "Hospitalisation",
  hospitalisationSchema
);
export default hospitalisation;
