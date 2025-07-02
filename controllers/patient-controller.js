import Patient from "../models/patient.js";

export const getOnePatient = (req, res) => {
  const patientId = req.params.id;
  Patient
    .findOne({ _id: patientId })
    .then((foundPatient) => {
      if (!foundPatient) {
        return res.status(404).json({ message: "Patient non trouvé" });
      }
      res
        .status(200)
        .json({ message: "Voici le patient:", patient: foundPatient });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération du patient",
        error: err.message,
      });
    });
};

export const getAllPatients = (req, res) => {
  Patient
    .find()
    .then((patients) => {
      res.status(200).json({ message: "Voici tous les patients:", patients });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des patients",
        error: err.message,
      });
    });
};

export const addPatient = (req, res) => {
  const newPatient = new Patient({
    nom: req.body.nom,
    prenom: req.body.prenom,
    dateNaissance: req.body.dateNaissance,
    address: req.body.address,
    telephone: req.body.telephone,
    email: req.body.email,
    histoConsultations: req.body.histoConsultations || [],
  });

  newPatient
    .save()
    .then(() => {
      res
        .status(201)
        .json({ message: "Patient créé avec succès", patient: newPatient });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de l'ajout du nouveau patient",
        error: err.message,
      });
    });
};

export const modifyPatient = (req, res) => {
  const patientId = req.params.id;
  const updatedData = req.body;

  Patient
    .findByIdAndUpdate(patientId, updatedData, { new: true })
    .then((updatedPatient) => {
      if (!updatedPatient) {
        return res.status(404).json({ message: "Patient non trouvé" });
      }
      res.status(200).json({
        message: "Patient modifié avec succès",
        patient: updatedPatient,
      });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la modification du patient",
        error: err.message,
      });
    });
};

export const deletePatient = (req, res) => {
  const patientId = req.params.id;

  Patient
    .findByIdAndDelete(patientId)
    .then((deletedPatient) => {
      if (!deletedPatient) {
        return res.status(404).json({ message: "Patient non trouvé" });
      }
      res.status(200).json({ message: "Patient supprimé avec succès" });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la suppression du patient",
        error: err.message,
      });
    });
};
