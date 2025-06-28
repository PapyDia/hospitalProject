import UserAuth from "../models/user-auth.js";

export const getAllUsers = (req, res) => {
  UserAuth.find()
    .then((users) => {
      res.status(200).json({ message: "Voici tous les utilisateurs:" }, users);
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des utilisateurs",
        error: err.message,
      });
    });
};

export const createUser = (req, res) => {
  const newUser = new UserAuth({
    nomUtilisateur: req.body.nomUtilisateur,
    prenomUtilisateur: req.body.prenomUtilisateur,
    password: req.body.password,
    email: req.body.email,
    role: req.body.role,
    telephone: req.body.telephone,
  });
  newUser
    .save()
    .then(() => {
      res
        .status(201)
        .json({ message: "Utilisateur créé avec succès", user: newUser });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la création de l'utilisateur",
        error: err.message,
      });
    });
};

export const deleteUser = (req, res) => {
  const userId = req.params.id;

  UserAuth.findByIdAndDelete(userId)
    .then((deletedUser) => {
      if (!deletedUser) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
      }
      res.status(200).json({ message: "Utilisateur supprimé avec succès" });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la suppression de l'utilisateur",
        error: err.message,
      });
    });
};
