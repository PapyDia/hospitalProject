import mongoose from "mongoose";
import UserAuth from "./utilisateur-auth.js";

const adminSchema = UserAuth.discriminator(
  "Admin",
  new mongoose.Schema(
    {
      niveauAcces: {
        type: String,
        enum: ["super", "standard"],
        default: "standard",
      },
    },
    { collection: "admins" } // Spécifie la collection pour les administrateurs
  )
);
const admin = mongoose.model("Admin", adminSchema);

export default admin;
