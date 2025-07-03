import Facture from "../models/facture.js";

export const getAllFactures = (req, res) => {
  Facture.find()
    .populate("patient", "nom prenom")
    .then((factures) => {
      res.status(200).json({
        message: "Voici toutes les factures",
        factures,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des factures",
        error: error.message,
      });
    });
};

export const getFactureById = (req, res) => {
  const factureId = req.params.id;
  Facture.findById(factureId)
    .populate("patient", "nom prenom")
    .then((facture) => {
      if (!facture) {
        return res.status(404).json({
          message: "Facture non trouvée",
        });
      }
      res.status(200).json(facture);
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la récupération de la facture",
        error: error.message,
      });
    });
};

export const createFacture = (req, res) => {
  const newFacture = new Facture({
    patient: req.body.patient,
    datePaiement: req.body.datePaiement,
    montantTotal: req.body.montantTotal,
    status: req.body.status || "en attente",
  });
  newFacture
    .save()
    .then((facture) => {
      res.status(201).json({
        message: "Facture enregistrée avec succès",
        facture,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de l'enregistrement de la facture",
        error: error.message,
      });
    });
};

export const updateFacture = (req, res) => {
  const factureId = req.params.id;
  const updateData = req.body;
  const verifyStatus = updateData.status;

  if (verifyStatus === "payée" || verifyStatus === "annulée") {
    delete updateData.datePaiement;
  }

  Facture.findByIdAndUpdate(factureId, updateData, { new: true })
    .populate("patient", "nom prenom")
    .then((facture) => {
      if (!facture) {
        return res.status(404).json({
          message: "Facture non trouvée",
        });
      }
      res.status(200).json({
        message: "Facture mise à jour avec succès",
        facture,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la modification de la facture",
        error: error.message,
      });
    });
};

export const deleteFacture = (req, res) => {
  const factureId = req.params.id;
  Facture.findByIdAndDelete(factureId)
    .then((facture) => {
      if (!facture) {
        return res.status(404).json({
          message: "Facture non trouvée",
        });
      }
      res.status(200).json({
        message: "Facture supprimée avec succès",
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Erreur lors de la suppression de la facture",
        error: error.message,
      });
    });
};
