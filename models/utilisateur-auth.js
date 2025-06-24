import mongoose from "mongoose";

// Options pour le schéma, incluant la clé de discrimination et le nom de la collection
const options = { discrminatorKey: "role", collection: "users" };

// Définition du schéma de base pour l'authentification des utilisateurs
const userAuthSchema = new mongoose.Schema(
  {
    nomUtilisateur: {
      type: String,
      required: true,
    },
    prenomUtilisateur: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      required: true,
    },
    telephone: {
      type: String,
      required: true,
    },
  },
  options
);

const UserAuth = mongoose.model("UserAuth", userAuthSchema);

export default UserAuth;
