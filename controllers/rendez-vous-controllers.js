import RendezVous from "../models/rendez-vous.js";


export const getAllRendezVous = (req, res) => {
    RendezVous.find()
        .then((rendezVous) => {
        res.status(200).json({ message: "Voici tous les rendez-vous", rendezVous });
        })
        .catch((err) => {
        res.status(500).json({
            message: "Erreur lors de la récupération des rendez-vous",
            error: err.message,
        });
        });
    }
export const getOneRendezVous = (req, res) => {
    const rendezVousId = req.params.id;

    RendezVous.findById(rendezVousId)
        .then((foundRendezVous) => {
        if (!foundRendezVous) {
            return res.status(404).json({ message: "Ce rendez-vous n'est pas enregistré !" });
        }
        res.status(200).json({ message: "Voici le rendez-vous", rendezVous: foundRendezVous });
        })
        .catch((err) => {
        res.status(500).json({
            message: "Erreur lors de la récupération du rendez-vous",
            error: err.message,
        });
        });
}

export const addRendezVous = (req, res) => {
    const newRendezVous = new RendezVous({
        date: req.body.date,
        heure: req.body.heure,
        patient: req.body.patient,
        medecin: req.body.medecin,
        notificationEnvoyee: req.body.notificationEnvoyee 
    });

    newRendezVous
        .save()
        .then(() => {
        res.status(201).json({ message: "Rendez-vous créé avec succès", rendezVous: newRendezVous });
        })
        .catch((err) => {
        res.status(500).json({
            message: "Erreur lors de l'ajout du nouveau rendez-vous",
            error: err.message,
        });
        });
}

export const modifyRendezVous = (req, res) => {
    const rendezVousId = req.params.id;
    const dataUpdated = req.body;

    RendezVous.findByIdAndUpdate(rendezVousId, dataUpdated, { new: true })
        .then((foundRendezVous) => {
        if (!foundRendezVous) {
            return res.status(404).json({ message: "Rendez-vous non trouvé !" });
        }
        res.status(200).json({ message: "Rendez-vous modifié avec succès", rendezVous: foundRendezVous });
        })
        .catch((err) => {
        res.status(500).json({ message: "Erreur lors de la modification du rendez-vous", error: err.message });
        });
}

export const deleteRendezVous = (req, res) => {
    const rendezVousId = req.params.id;

    RendezVous.findByIdAndDelete(rendezVousId)
        .then((deletedRendezVous) => {
        if (!deletedRendezVous) {
            return res.status(404).json({ message: "Rendez-vous non trouvé" });
        }
        res.status(200).json({ message: "Rendez-vous supprimé avec succès" });
        })
        .catch((err) => {
        res.status(500).json({
            message: "Erreur lors de la suppression du rendez-vous",
            error: err.message,
        });
        });
}