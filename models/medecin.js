import mongoose from "mongoose";
import UserAuth from "./utilisateur-auth.js";

const medecinSchema = UserAuth.discriminator(
  "medecin",
  new mongoose.Schema({
    specialite: {
      type: String,
      required: true,
      enum: [
        "médecine générale",
        "cardiologie",
        "dermatologie",
        "gastro-entérologie",
        "neurologie",
        "pédiatrie",
        "psychiatrie",
        "radiologie",
        "chirurgie",
        "autre",
      ],
    },
    planningId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Planning",
      required: true,
    },
  })
);

const medecin = mongoose.model("Medecin", medecinSchema);

export default medecin;
