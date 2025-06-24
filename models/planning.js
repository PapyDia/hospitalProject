import mongoose from "mongoose";

const planningSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  heureDebut: {
    type: String,
    required: true,
  },
  heureFin: {
    type: String,
    required: true,
  },
  medecinId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medecin",
    required: true,
  },
  infirmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Infirmer",
    required: true,
  },
});

const planning = mongoose.model("Planning", planningSchema);
export default planning;