import mongoose from "mongoose";

const dossierSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  medecinId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medecin",
    required: true,
  },
  numeroDossier: {
    type: String,
    required: true,
  },
  dateCreation: {
    type: Date,
    default: Date.now,
  },
});

const DossierMedical = mongoose.model("DossierMedical", dossierSchema);
export default DossierMedical;