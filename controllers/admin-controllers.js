import Admin from "../models/admin.js";

export const getOneAdmin = (req, res) => {
  const adminId = req.params.id;
  Admin.findById(adminId)
    .then((foundAdmin) => {
      if (!foundAdmin) {
        return res.status(404).json({ message: "Admin non trouvé !" });
      }
      res.status(200).json({ foundAdmin });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Error retrieving the admin",
        error: err.message,
      });
    });
};

export const getAllAdmins = (req, res) => {
  Admin.find()
    .then((admins) => {
      res.status(200).json({ message: "Voici tous les admins:", admins });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Error retrieving all admins",
        error: err.message,
      });
    });
};

export const addAdmin = (req, res) => {
  const newAdmin = new Admin({
    nomUtilisateur: req.body.nomUtilisateur,
    motDePasse: req.body.motDePasse,
    email: req.body.email,
    telephone: req.body.telephone,
  });

  newAdmin
    .save()
    .then(() => {
      res.status(201).json({ message: "Admin créé avec succès", newAdmin });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de l'ajout du nouvel admin",
        error: err.message,
      });
    });
};

export const deleteAdmin = (req, res) => {
  const adminId = req.params.id;

  Admin.findByIdAndDelete(adminId)
    .then((deletedAdmin) => {
      if (!deletedAdmin) {
        return res.status(404).json({ message: "Admin non trouvé !" });
      }
      res.status(200).json({ message: "Admin supprimé avec succès" });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la suppression de l'admin",
        error: err.message,
      });
    });
};
