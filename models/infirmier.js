import mongoose from "mongoose";
import UserAuth from "./utilisateur-auth.js";

const infirmierSchema = UserAuth.discriminator(
  "infirmier",
  new mongoose.Schema({
    // Ajoutez ici les champs spécifiques à l'infirmier
    // Par exemple, si un infirmier a un identifiant de service :

    planningId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Planning",
      required: true,
    },
  })
);

const Infirmier = mongoose.model("Infirmier", infirmierSchema);
export default Infirmier;
