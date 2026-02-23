import mongoose from "mongoose";

const infirmierSchema = new mongoose.Schema({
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
    default: "Infirmier(e)"
  },
});

const Infirmier = mongoose.model("Infirmier", infirmierSchema);
export default Infirmier;
