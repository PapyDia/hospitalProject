import mongoose from "mongoose";

const RVSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  heure: {
    type: String,
    required: true,
  },
  medecinId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medecin",
    required: true,
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },
  notificationEnvoyee: {
    type: String,
    required: true,
  },
});

const RendezVous = mongoose.model("RendezVous", RVSchema);
export default RendezVous;
