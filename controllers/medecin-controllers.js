import Medecin from "../models/medecin.js";

export const getAllMedecins = (req, res) => {
  Medecin
    .find()
    .then((medecins) => {
      res.status(200).json({ message: "Voici tous les médecins:", medecins });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des médecins",
        error: err.message,
      });
    });
}


export const getOneMedecin = (req, res) => {
  const medecinId = req.params.id;
  Medecin
    .findById(medecinId)
    .then((foundMedecin) => {
        if (!foundMedecin) {
            return res.status(404).json({ message: "Médecin non trouvé" });
        }
        res.status(200).json({ message: "Voici le médecin:", medecin: foundMedecin });
        })
    .catch((err) => {
        res.status(500).json({
            message: "Erreur lors de la récupération du médecin",
            error: err.message,
        });
    });
};

export const addMedecin = (req, res) => {
  const newMedecin = new Medecin({
    nom: req.body.nom,
    prenom: req.body.prenom,
    telephone: req.body.telephone,
    email: req.body.email,
    motDePasse: req.body.motDePasse,
    specialite: req.body.specialite,
    role: req.body.role,
  });

  newMedecin
    .save()
    .then(() => {
      res.status(201).json({ message: "Médecin créé avec succès", medecin: newMedecin });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de l'ajout du nouveau médecin",
        error: err.message,
      });
    });
};

export const updateMedecin = (req, res) => {
  const medecinId = req.params.id;
  const updatedData = req.body;

  Medecin
    .findByIdAndUpdate(medecinId, updatedData, { new: true })
    .then((updatedMedecin) => {
      if (!updatedMedecin) {
        return res.status(404).json({ message: "Médecin non trouvé" });
      }
      res.status(200).json({ message: "Médecin mis à jour avec succès", medecin: updatedMedecin });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la mise à jour du médecin",
        error: err.message,
      });
    });
};

export const deleteMedecin = (req, res) => {
  const medecinId = req.params.id;

  Medecin
    .findByIdAndDelete(medecinId)
    .then((deletedMedecin) => {
      if (!deletedMedecin) {
        return res.status(404).json({ message: "Médecin non trouvé" });
      }
      res.status(200).json({ message: "Médecin supprimé avec succès" });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la suppression du médecin",
        error: err.message,
      });
    });
};

