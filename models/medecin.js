import mongoose from "mongoose";

const medecinSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
  },
  prenom: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  telephone: {
    type: String,
    required: true,
  },
  motDePasse: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: "Medecin"
  },
  specialite: {
    type: String,
    required: true,
  },
});

const Medecin = mongoose.model("Medecin", medecinSchema);
export default Medecin;
