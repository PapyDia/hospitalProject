import mongoose from "mongoose";

const RVSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },
  heure: {
    type: String,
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
    type: Boolean,
  },
});

const RendezVous = mongoose.model("RendezVous", RVSchema);
export default RendezVous;
