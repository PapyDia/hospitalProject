import DossierMedical from "../models/dossierMedical.js";

export const getAllDossiersMedical = (req, res) => {
  DossierMedical.find()
    .populate("patientId", "nom prenom")
    .populate("medecinId", "nom prenom specialite")
    .then((dossiers) => {
      res.status(200).json({
        message: "Voici tous les dossiers médicaux",
        dossiers,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des dossiers médicaux",
        error: error.message,
      });
    });
};

export const getOneDossierMedical = (req, res) => {
  const numeroDossier = req.params.numeroDossier;

  DossierMedical.findOne({ numeroDossier })
    .populate("patientId", "nom prenom")
    .populate("medecinId", "nom prenom specialite")
    .then((dossier) => {
      if (!dossier) {
        return res.status(404).json({
          message: "Dossier médical non trouvé",
        });
      }
      res.status(200).json(dossier);
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la récupération du dossier médical",
        error: error.message,
      });
    });
};

export const createDossierMedical = (req, res) => {
  const newDossier = new DossierMedical({
    patient: req.body.patient,
    medecin: req.body.medecin,
    numeroDossier: req.body.numeroDossier,
    dateCreation: Date.now(),
  });

  newDossier
    .save()
    .then((dossier) => {
      res.status(201).json({
        message: "Nouveau dossier créé avec succès",
        dossier,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la création du dossier médical",
        error: error.message,
      });
    });
};

export const updateDossierMedical = (req, res) => {
  const dossierId = req.params.id;
  const updateData = req.body;

  delete updateData.nomumeroDossier; // supprimer le champ numeroDossier si présent
  delete updateData.dateCreation; // supprimer le champ dateCreation si présent

  DossierMedical.findByIdAndUpdate(dossierId, updateData, { new: true })
    .then((updatedDossier) => {
      if (!updatedDossier) {
        return res.status(404).json({
          message: "Dossier médical non trouvé",
        });
      }
      res.status(200).json({
        message: "Dossier médical mis à jour avec succès",
        updatedDossier,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la mise à jour du dossier médical",
        error: error.message,
      });
    });
};

export const deleteDossierMedical = (req, res) => {
  const dossierId = req.params.id;

  DossierMedical.findByIdAndDelete(dossierId)
    .then((deletedDossier) => {
      if (!deletedDossier) {
        return res.status(404).json({
          message: "Dossier médical non trouvé",
        });
      }
      res.status(200).json({
        message: "Dossier médical supprimé avec succès",
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la suppression du dossier médical",
        error: error.message,
      });
    });
};
