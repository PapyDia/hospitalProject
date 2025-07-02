import Chambre from "../models/chambre.js";

export const getAllChambres = (req, res) => {
  Chambre.find()
    .then((chambres) => {
      res.status(200).json({ message: "Voici toutes les chambres", chambres });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des chambres",
        error: err.message,
      });
    });
};


export const getOneChambre = (req, res) => {
  const chambreId = req.params.id;

  Chambre.findById(chambreId)
    .then((foundChambre) => {
      if (!foundChambre) {
        return res.status(404).json({ message: "Chambre non trouvée" });
      }
      res.status(200).json({ message: "Voici la chambre", chambre: foundChambre });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération de la chambre",
        error: err.message,
      });
    });
};

export const addChambre = (req, res) => {
  const newChambre = new Chambre({
    numero: req.body.numero,
    type: req.body.type,
    nombreLits: req.body.nombreLits,
    occupation: req.body.occupation
  });

  newChambre
    .save()
    .then(() => {
      res.status(201).json({ message: "Chambre créée avec succès", chambre: newChambre });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de l'ajout de la nouvelle chambre",
        error: err.message,
      });
    });
};

export const deleteChambre = (req, res) => {
  const chambreId = req.params.id;

  Chambre.findByIdAndDelete(chambreId)
    .then((deletedChambre) => {
      if (!deletedChambre) {
        return res.status(404).json({ message: "Chambre non trouvée" });
      }
      res.status(200).json({ message: "Chambre supprimée avec succès" });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la suppression de la chambre",
        error: err.message,
      });
    });
}
