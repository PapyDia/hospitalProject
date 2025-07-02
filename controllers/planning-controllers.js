import Planning from "../models/planning.js";

export const getAllPlannings = (req, res) => {
  Planning.find()
    .then((plannings) => {
      res.status(200).json({ message: "Voici tous les plannings", plannings });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des plannings",
        error: err.message,
      });
    });
}

export const getOnePlanning = (req, res) => {
  const planningId = req.params.id;

  Planning.findById(planningId)
    .then((foundPlanning) => {
      if (!foundPlanning) {
        return res.status(404).json({ message: "Planning non trouvé" });
      }
      res.status(200).json({ message: "Voici le planning", planning: foundPlanning });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération du planning",
        error: err.message,
      });
    });
};

export const addPlanning = (req, res) => {
  const newPlanning = new Planning({
    date: req.body.date,
    medecin: req.body.medecin,
    patient: req.body.patient,
    heureDebut: req.body.heureDebut,
    heureFin: req.body.heureFin
  });

  newPlanning
    .save()
    .then(() => {
      res.status(201).json({ message: "Planning créé avec succès", planning: newPlanning });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de l'ajout du nouveau planning",
        error: err.message,
      });
    });
};

export const modifyPlanning = (req, res) => {
  const planningId = req.params.id;
  const dataUpdated = req.body;

  Planning.findByIdAndUpdate(planningId, dataUpdated, { new: true })
    .then((foundPlanning) => {
        if (!foundPlanning) {
            return res.status(404).json({ message: "Planning non trouvé !" });
        }
        res.status(200).json({ message: "Planning modifié avec succès", planning: foundPlanning });
        }
    )
    .catch((err) => {
      res.status(500).json({ message: "Erreur lors de la modification du planning", error: err.message });
    }
    );
};

export const deletePlanning = (req, res) => {
  const planningId = req.params.id;

  Planning.findByIdAndDelete(planningId)
    .then((deletedPlanning) => {
      if (!deletedPlanning) {
        return res.status(404).json({ message: "Planning non trouvé" });
      }
      res.status(200).json({ message: "Planning supprimé avec succès" });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la suppression du planning",
        error: err.message,
      });
    }
    );
};