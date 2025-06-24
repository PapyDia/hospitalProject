import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  dateNaissance: { type: Date, required: true },
  address: { type: String, required: true },
  telephone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  histoConsultations: [],
});

const patient = mongoose.model("Patient", patientSchema);
export default patient;